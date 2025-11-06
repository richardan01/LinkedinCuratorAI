// Background service worker for LinkedIn Curator AI

let latestPostData = null;
let cachedSettings = null;

// Default configuration
const DEFAULT_CONFIG = {
  backendUrl: 'https://linkedin-curator-198258385336.us-central1.run.app',
  geminiApiKey: '',
  notifications: true,
  autoSave: false
};

// Load settings from storage
async function getSettings() {
  if (cachedSettings) {
    return cachedSettings;
  }

  try {
    const result = await chrome.storage.sync.get(DEFAULT_CONFIG);
    cachedSettings = result;
    return result;
  } catch (error) {
    console.error('Error loading settings:', error);
    return DEFAULT_CONFIG;
  }
}

// Show notification to user
async function showNotification(title, message, type = 'info') {
  const settings = await getSettings();

  if (!settings.notifications) {
    return;
  }

  const iconMap = {
    success: 'icons/icon128.png',
    error: 'icons/icon128.png',
    info: 'icons/icon128.png'
  };

  try {
    await chrome.notifications.create({
      type: 'basic',
      iconUrl: iconMap[type],
      title: title,
      message: message,
      priority: 2
    });
  } catch (error) {
    console.error('Error showing notification:', error);
  }
}

// Message listener
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  // Save post data
  if (request.action === "save_post_data") {
    latestPostData = request.data;
    console.log("📥 Post data saved in background:", latestPostData);
    sendResponse({ status: "saved" });
    return false;
  }

  // Get post data
  if (request.action === "get_post_data") {
    if (!latestPostData) {
      sendResponse({ error: "No post data available." });
    } else {
      sendResponse({ text: latestPostData.text });
    }
    return false;
  }

  // Get comment suggestions
  if (request.action === "get_comments") {
    if (!latestPostData) {
      sendResponse({ error: "No post data available." });
      return false;
    }

    console.log("🧠 Fetching comment suggestions for:", latestPostData);

    // Async operation
    (async () => {
      try {
        const settings = await getSettings();
        const backendUrl = settings.backendUrl || DEFAULT_CONFIG.backendUrl;

        const response = await fetch(`${backendUrl}/generate-comments`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(settings.geminiApiKey && { "X-Gemini-API-Key": settings.geminiApiKey })
          },
          body: JSON.stringify(latestPostData),
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        console.log("✅ Comments received:", data);
        sendResponse({ comments: data.comments });

      } catch (error) {
        console.error("❌ Error fetching comments:", error);
        sendResponse({ error: error.message || error.toString() });
        await showNotification(
          'Comment Generation Failed',
          'Could not generate comments. Check your backend connection.',
          'error'
        );
      }
    })();

    return true; // Keeps message channel open for async response
  }

  // Inject comment into LinkedIn post
  if (request.action === "inject_comment") {
    const tabId = request.tabId || sender.tab?.id;

    chrome.scripting.executeScript({
      target: { tabId: tabId },
      func: (commentText) => {
        const targetPost = document.querySelector('[data-ai-curator-comment-target="true"]');
        if (!targetPost) {
          alert("⚠️ Could not find the correct post. Please re-click 'Post Comment' on the post.");
          return;
        }

        const commentBox = targetPost.querySelector('div[role="textbox"]');
        if (commentBox) {
          commentBox.focus();
          document.execCommand("insertText", false, commentText);
        } else {
          alert("⚠️ Comment box not found. Please click 'Comment' on the post manually before hitting 'Post This'.");
        }

        // Clean up marker
        targetPost.removeAttribute("data-ai-curator-comment-target");
      },
      args: [request.comment]
    });

    sendResponse({ status: "injected" });
    return false;
  }

  // Settings updated - clear cache
  if (request.type === "SETTINGS_UPDATED") {
    cachedSettings = null;
    console.log("⚙️ Settings cache cleared");
    sendResponse({ status: "acknowledged" });
    return false;
  }

  // Show notification (requested by content script)
  if (request.action === "show_notification") {
    showNotification(
      request.title || 'LinkedIn Curator AI',
      request.message || 'Action completed',
      request.type || 'info'
    );
    sendResponse({ status: "shown" });
    return false;
  }

  // Health check
  if (request.action === "health_check") {
    (async () => {
      try {
        const settings = await getSettings();
        const backendUrl = settings.backendUrl || DEFAULT_CONFIG.backendUrl;

        const response = await fetch(backendUrl, {
          method: 'GET',
          signal: AbortSignal.timeout(5000)
        });

        if (response.ok) {
          sendResponse({ status: "healthy", backendUrl });
        } else {
          sendResponse({ status: "unhealthy", error: `HTTP ${response.status}` });
        }
      } catch (error) {
        sendResponse({ status: "unhealthy", error: error.message });
      }
    })();

    return true;
  }
});

// Listen for extension installation or update
chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === 'install') {
    console.log('🎉 LinkedIn Curator AI installed!');

    // Show welcome notification
    await showNotification(
      'Welcome to LinkedIn Curator AI!',
      'Setting up your AI-powered LinkedIn assistant...',
      'info'
    );

    // Open welcome page on first install
    chrome.tabs.create({ url: chrome.runtime.getURL('welcome.html') });

  } else if (details.reason === 'update') {
    console.log('🔄 LinkedIn Curator AI updated to version 2.0');

    await showNotification(
      'Extension Updated',
      'LinkedIn Curator AI has been updated with new features!',
      'info'
    );
  }
});

// Periodic health check (optional)
chrome.alarms.create('healthCheck', { periodInMinutes: 30 });

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === 'healthCheck') {
    const settings = await getSettings();
    const backendUrl = settings.backendUrl || DEFAULT_CONFIG.backendUrl;

    try {
      const response = await fetch(backendUrl, {
        method: 'GET',
        signal: AbortSignal.timeout(5000)
      });

      if (!response.ok) {
        console.warn('⚠️ Backend health check failed:', response.status);
      }
    } catch (error) {
      console.warn('⚠️ Backend health check failed:', error.message);
    }
  }
});
