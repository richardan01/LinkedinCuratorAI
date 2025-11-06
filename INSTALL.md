# LinkedIn Curator AI - Installation Guide

Welcome to LinkedIn Curator AI! This guide will help you install and configure the extension in minutes.

## 📋 Table of Contents

1. [Quick Start (Recommended)](#quick-start-recommended)
2. [Prerequisites](#prerequisites)
3. [Installation Methods](#installation-methods)
4. [Configuration](#configuration)
5. [Extension Installation](#extension-installation)
6. [Troubleshooting](#troubleshooting)

---

## 🚀 Quick Start (Recommended)

The fastest way to get started:

### For Linux/Mac Users:

```bash
# 1. Clone the repository
git clone https://github.com/AJ141181/LinkedIn-AI-Assistant.git
cd LinkedIn-AI-Assistant

# 2. Run the automated setup script
chmod +x setup.sh
./setup.sh

# 3. Follow the on-screen instructions
```

### For Windows Users:

```batch
# 1. Clone the repository
git clone https://github.com/AJ141181/LinkedIn-AI-Assistant.git
cd LinkedIn-AI-Assistant

# 2. Run the automated setup script
setup.bat

# 3. Follow the on-screen instructions
```

The setup script will:
- Check prerequisites
- Install backend dependencies
- Create configuration files
- Guide you through the setup process

---

## 📦 Prerequisites

Before installing, make sure you have:

- **Python 3.8+** - [Download Python](https://www.python.org/downloads/)
- **pip** (Python package manager) - Usually comes with Python
- **Google Chrome or Microsoft Edge** - For the extension
- **Google Gemini API Key** - [Get your free API key](https://makersuite.google.com/app/apikey)
- **Google Cloud Service Account** (Optional) - For Google Sheets integration

### System Requirements

- **OS**: Windows 10+, macOS 10.14+, or Linux
- **RAM**: 2GB minimum
- **Internet**: Required for AI processing
- **Browser**: Chrome 88+ or Edge 88+

---

## 🔧 Installation Methods

Choose one of the following installation methods:

### Method 1: Automated Setup (Recommended)

Use our automated setup scripts for the easiest installation experience.

**Linux/Mac:**
```bash
./setup.sh
```

**Windows:**
```batch
setup.bat
```

### Method 2: Manual Installation

If you prefer manual control or the automated script doesn't work:

#### Step 1: Install Backend Dependencies

```bash
pip install -r requirements.txt
```

#### Step 2: Create Environment File

Create a `.env` file in the project root:

```env
# Google Gemini API Key
GOOGLE_API_KEY=your_api_key_here

# Backend Configuration
PORT=8080
FLASK_ENV=production
```

#### Step 3: Set Up Google Service Account (Optional)

For Google Sheets integration:

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable **Google Sheets API** and **Google Drive API**
4. Create a **Service Account**:
   - Go to IAM & Admin → Service Accounts
   - Create new service account
   - Grant "Editor" role
   - Create JSON key
5. Download the JSON credentials
6. Save as `backend/keys/credentials.json`

#### Step 4: Test Backend

```bash
# Start the backend server
python backend/main.py

# You should see:
# ✅ LinkedIn Agent Backend is running
# Running on http://localhost:8080
```

---

## ⚙️ Configuration

### Getting Your API Keys

#### Google Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key
5. Add to your `.env` file or extension settings

**Note**: The extension comes pre-configured with a default backend that has API keys. You only need your own key if you want more control or higher rate limits.

#### Google Service Account Setup

1. **Create Project**:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Click "New Project"
   - Name it "LinkedIn Curator AI"

2. **Enable APIs**:
   - Search for "Google Sheets API" → Enable
   - Search for "Google Drive API" → Enable

3. **Create Service Account**:
   - IAM & Admin → Service Accounts → Create
   - Name: `linkedin-curator-sa`
   - Role: Editor
   - Create JSON key → Download

4. **Place Credentials**:
   - Save JSON as `backend/keys/credentials.json`

5. **Share Your Sheet**:
   - Open your Google Sheet
   - Click "Share"
   - Add the service account email (found in the JSON)
   - Grant "Editor" access

---

## 🧩 Extension Installation

### Step 1: Load Extension in Chrome/Edge

1. Open your browser
2. Navigate to:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`

3. **Enable Developer Mode**:
   - Toggle the switch in the top-right corner

4. **Load Unpacked Extension**:
   - Click "Load unpacked"
   - Navigate to the `frontend/` folder in this project
   - Select the folder

5. **Pin the Extension**:
   - Click the puzzle icon in the browser toolbar
   - Find "LinkedIn Curator AI"
   - Click the pin icon to keep it visible

### Step 2: Configure Extension Settings

1. Click the extension icon in your toolbar
2. Right-click → "Options" (or click the gear icon)
3. Configure:
   - **Backend URL**: Leave default or enter your custom URL
   - **API Keys**: Optional (for custom deployment)
   - **Preferences**: Enable/disable notifications, auto-save, etc.

4. Click "Test Connection" to verify backend connectivity
5. Click "Save Settings"

### Step 3: Start Using!

1. Visit [LinkedIn Feed](https://linkedin.com/feed)
2. You'll see two new buttons on every post:
   - **🔖 Save Post** - Save and process with AI
   - **💬 Post Comment** - Get AI comment suggestions

---

## 🎯 Usage Guide

### Saving Posts

1. Browse LinkedIn feed
2. Find an interesting post
3. Click **🔖 Save Post**
4. Wait for confirmation (usually 2-3 seconds)
5. Post is saved with AI-generated summary, tags, and comments

### Using AI Comments

1. Find a post you want to comment on
2. Click **💬 Post Comment**
3. Click the extension icon in your toolbar
4. Review the 3 AI-generated comment suggestions
5. Edit if needed
6. Click "Post This" to insert into LinkedIn's comment box
7. Review and submit on LinkedIn

### Viewing Saved Posts

All saved posts are automatically logged to a Google Sheet:

1. Check your Google Drive
2. Look for folder: "F_LinkedIn_AI_Curation"
3. Open sheet: "S_LinkedIn_AI_Curation"
4. View all your curated content with metrics!

---

## 🐛 Troubleshooting

### Extension Not Loading

**Problem**: Extension fails to load in browser

**Solutions**:
- Ensure you selected the `frontend/` folder, not the root project folder
- Check browser console for errors (F12 → Console)
- Try removing and re-adding the extension
- Make sure Developer Mode is enabled

### Backend Connection Failed

**Problem**: "Could not connect to backend" error

**Solutions**:

1. **Check if backend is running**:
   ```bash
   curl http://localhost:8080/
   # Should return: "✅ LinkedIn Agent Backend is running"
   ```

2. **Verify backend URL in settings**:
   - Extension settings → Backend URL
   - Default: `https://linkedin-curator-198258385336.us-central1.run.app`
   - Local: `http://localhost:8080`

3. **Check firewall/antivirus**:
   - Allow Python through firewall
   - Allow localhost connections

4. **View backend logs**:
   ```bash
   python backend/main.py
   # Watch for error messages
   ```

### Google Sheets Not Working

**Problem**: Posts save but don't appear in Google Sheets

**Solutions**:

1. **Verify credentials**:
   - Check `backend/keys/credentials.json` exists
   - Ensure it's valid JSON (not corrupted)

2. **Share your sheet**:
   - Copy service account email from credentials.json
   - Share your Google Sheet with that email
   - Grant "Editor" permission

3. **Check API status**:
   - Ensure Google Sheets API is enabled
   - Ensure Google Drive API is enabled
   - Visit [Google Cloud Console](https://console.cloud.google.com)

4. **View backend logs**:
   - Look for "Google Sheets" related errors
   - Check for authentication failures

### Buttons Not Appearing on LinkedIn

**Problem**: No save/comment buttons on LinkedIn posts

**Solutions**:

1. **Refresh the page**: Sometimes the content script needs time to load
2. **Check URL**: Extension only works on `linkedin.com/feed/*`
3. **Check browser console**:
   - Press F12 → Console
   - Look for "content.js running..." message
   - Check for errors
4. **Reinstall extension**:
   - Remove and re-add the extension
   - Clear browser cache

### API Rate Limits

**Problem**: "Rate limit exceeded" errors

**Solutions**:

1. **Use your own API key**:
   - Get free key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Add to extension settings
   - Higher rate limits for personal keys

2. **Wait and retry**:
   - Free tier has daily limits
   - Wait 24 hours or upgrade to paid tier

3. **Deploy your own backend**:
   - See DEPLOYMENT.md for cloud deployment
   - Use your own infrastructure

### Performance Issues

**Problem**: Slow response times or timeouts

**Solutions**:

1. **Check internet connection**
2. **Use a closer backend region**:
   - Deploy to Cloud Run in your region
   - Reduces latency
3. **Reduce simultaneous requests**:
   - Save posts one at a time
   - Wait for each to complete

---

## 🔒 Privacy & Security

- **Data Storage**: All data is processed through Google Gemini API
- **Credentials**: Stored locally in extension settings
- **Google Sheets**: Uses your own Google account
- **No Tracking**: We don't collect any usage data
- **Open Source**: Full code available for review

---

## 🆘 Getting Help

If you encounter issues not covered here:

1. **Check GitHub Issues**: [View existing issues](https://github.com/AJ141181/LinkedIn-AI-Assistant/issues)
2. **Create New Issue**: Include:
   - Error message
   - Browser version
   - Steps to reproduce
   - Console logs (F12 → Console)
3. **Logs Location**:
   - Browser console: F12 → Console
   - Backend logs: Terminal where you ran `python backend/main.py`

---

## 🎉 Success Checklist

Before you start using the extension, verify:

- [ ] Backend dependencies installed (`pip install -r requirements.txt`)
- [ ] `.env` file created with `GOOGLE_API_KEY`
- [ ] Backend starts without errors (`python backend/main.py`)
- [ ] Extension loaded in browser (appears in extensions list)
- [ ] Extension settings configured (Backend URL set)
- [ ] Connection test passes (green checkmark in settings)
- [ ] Buttons appear on LinkedIn posts
- [ ] Test save works (post saves successfully)
- [ ] Google Sheets integration working (optional)

---

## 🚀 Next Steps

Once installed:

1. **Read USER_GUIDE.md** - Learn advanced features
2. **Configure preferences** - Customize to your workflow
3. **Start curating** - Save your first post!
4. **Deploy to cloud** - See DEPLOYMENT.md for production setup

---

## 📚 Additional Resources

- **User Guide**: `USER_GUIDE.md` - Detailed usage instructions
- **Deployment Guide**: `DEPLOYMENT.md` - Cloud deployment
- **API Documentation**: `API.md` - Backend API reference
- **Contributing**: `CONTRIBUTING.md` - How to contribute
- **GitHub Repository**: [LinkedIn-AI-Assistant](https://github.com/AJ141181/LinkedIn-AI-Assistant)

---

**Congratulations!** You're now ready to supercharge your LinkedIn experience with AI-powered curation! 🎉
