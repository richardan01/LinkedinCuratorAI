// Options page script for LinkedIn Curator AI

// Default configuration
const DEFAULT_CONFIG = {
    backendUrl: 'https://linkedin-curator-198258385336.us-central1.run.app',
    geminiApiKey: '',
    sheetsEmail: '',
    autoSave: false,
    notifications: true
};

// Load saved settings on page load
document.addEventListener('DOMContentLoaded', async () => {
    await loadSettings();
    attachEventListeners();
    // Auto-test connection on load
    setTimeout(testConnection, 500);
});

// Load settings from Chrome storage
async function loadSettings() {
    try {
        const result = await chrome.storage.sync.get(DEFAULT_CONFIG);

        document.getElementById('backendUrl').value = result.backendUrl || DEFAULT_CONFIG.backendUrl;
        document.getElementById('geminiApiKey').value = result.geminiApiKey || '';
        document.getElementById('sheetsEmail').value = result.sheetsEmail || '';
        document.getElementById('autoSave').checked = result.autoSave || false;
        document.getElementById('notifications').checked = result.notifications !== false;

        console.log('Settings loaded successfully');
    } catch (error) {
        console.error('Error loading settings:', error);
        showError('Failed to load settings: ' + error.message);
    }
}

// Save settings to Chrome storage
async function saveSettings() {
    try {
        const settings = {
            backendUrl: document.getElementById('backendUrl').value.trim(),
            geminiApiKey: document.getElementById('geminiApiKey').value.trim(),
            sheetsEmail: document.getElementById('sheetsEmail').value.trim(),
            autoSave: document.getElementById('autoSave').checked,
            notifications: document.getElementById('notifications').checked
        };

        // Validate backend URL
        if (!settings.backendUrl) {
            showError('Backend URL is required');
            return;
        }

        try {
            new URL(settings.backendUrl);
        } catch {
            showError('Invalid backend URL format');
            return;
        }

        // Save to Chrome storage
        await chrome.storage.sync.set(settings);

        showSuccess('Settings saved successfully!');
        console.log('Settings saved:', settings);

        // Notify other parts of the extension
        chrome.runtime.sendMessage({
            type: 'SETTINGS_UPDATED',
            settings
        });

    } catch (error) {
        console.error('Error saving settings:', error);
        showError('Failed to save settings: ' + error.message);
    }
}

// Test backend connection
async function testConnection() {
    const backendUrl = document.getElementById('backendUrl').value.trim();
    const statusDiv = document.getElementById('connectionStatus');
    const testBtn = document.getElementById('testConnection');

    if (!backendUrl) {
        showError('Please enter a backend URL first');
        return;
    }

    // Show checking status
    statusDiv.style.display = 'flex';
    statusDiv.className = 'status-indicator checking';
    statusDiv.innerHTML = '<div class="spinner"></div><span>Testing connection...</span>';
    testBtn.disabled = true;

    try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 10000); // 10 second timeout

        const response = await fetch(backendUrl, {
            method: 'GET',
            signal: controller.signal
        });

        clearTimeout(timeout);

        if (response.ok) {
            const text = await response.text();
            statusDiv.className = 'status-indicator success';
            statusDiv.innerHTML = `
                <span>✅</span>
                <span>Connection successful! Backend is running.</span>
            `;
            console.log('Backend response:', text);
        } else {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
    } catch (error) {
        console.error('Connection test failed:', error);

        statusDiv.className = 'status-indicator error';

        if (error.name === 'AbortError') {
            statusDiv.innerHTML = `
                <span>❌</span>
                <span>Connection timeout - backend not responding</span>
            `;
        } else {
            statusDiv.innerHTML = `
                <span>❌</span>
                <span>Connection failed: ${error.message}</span>
            `;
        }
    } finally {
        testBtn.disabled = false;
    }
}

// Reset to default settings
async function resetSettings() {
    if (!confirm('Are you sure you want to reset all settings to default values?')) {
        return;
    }

    try {
        await chrome.storage.sync.clear();
        await loadSettings();
        showSuccess('Settings reset to default values');
    } catch (error) {
        console.error('Error resetting settings:', error);
        showError('Failed to reset settings: ' + error.message);
    }
}

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const toggle = input.nextElementSibling;

    if (input.type === 'password') {
        input.type = 'text';
        toggle.textContent = 'Hide';
    } else {
        input.type = 'password';
        toggle.textContent = 'Show';
    }
}

// Show success message
function showSuccess(message) {
    const successDiv = document.getElementById('successMessage');
    const errorDiv = document.getElementById('errorMessage');

    errorDiv.classList.remove('show');
    successDiv.textContent = '✅ ' + message;
    successDiv.classList.add('show');

    setTimeout(() => {
        successDiv.classList.remove('show');
    }, 5000);
}

// Show error message
function showError(message) {
    const successDiv = document.getElementById('successMessage');
    const errorDiv = document.getElementById('errorMessage');

    successDiv.classList.remove('show');
    errorDiv.textContent = '❌ ' + message;
    errorDiv.classList.add('show');

    setTimeout(() => {
        errorDiv.classList.remove('show');
    }, 5000);
}

// Attach event listeners
function attachEventListeners() {
    document.getElementById('saveSettings').addEventListener('click', saveSettings);
    document.getElementById('testConnection').addEventListener('click', testConnection);
    document.getElementById('resetSettings').addEventListener('click', resetSettings);

    // Save on Enter key in input fields
    document.querySelectorAll('input[type="text"], input[type="password"], input[type="url"]').forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                saveSettings();
            }
        });
    });
}

// Make togglePassword globally accessible
window.togglePassword = togglePassword;
