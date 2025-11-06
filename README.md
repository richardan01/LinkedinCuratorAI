# 🚀 LinkedIn Curator AI

<div align="center">

**AI-Powered LinkedIn Content Curation Made Easy**

[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=google-chrome&logoColor=white)](https://chrome.google.com/webstore)
[![Powered by Gemini](https://img.shields.io/badge/Powered%20by-Google%20Gemini-8E75B2?logo=google&logoColor=white)](https://ai.google.dev/)
[![Python 3.8+](https://img.shields.io/badge/Python-3.8+-3776AB?logo=python&logoColor=white)](https://python.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[Features](#-key-features) •
[Quick Start](#-quick-start) •
[Installation](#-installation) •
[Documentation](#-documentation) •
[Demo](#-demo)

</div>

---

## 🎯 What is LinkedIn Curator AI?

**LinkedIn Curator AI** is a powerful Chrome extension that supercharges your LinkedIn experience with AI-powered content curation. Save posts, generate summaries, create hashtags, get comment suggestions, and automatically log everything to Google Sheets — all with a single click!

Built with **Google's Agent Development Kit (ADK)** and **Gemini AI**, it's the ultimate tool for:
- 📊 Content researchers tracking industry trends
- 🎯 Marketing professionals analyzing competitors
- 💼 Business developers monitoring leads
- 📝 Content creators seeking inspiration
- 🔍 Recruiters following thought leaders

---

## ✨ Key Features

### 🎨 **Effortless Installation**
- ⚡ **One-Command Setup**: Automated scripts for Mac, Linux, and Windows
- 🎉 **Interactive Onboarding**: Guided welcome experience for new users
- ⚙️ **Visual Settings Page**: Configure everything through a beautiful UI
- 🔌 **Plug-and-Play**: Works out of the box with default backend

### 🤖 **AI-Powered Curation**
- 📝 **Smart Summaries**: Gemini AI generates concise post summaries
- #️⃣ **Automatic Tagging**: Intelligent hashtag generation for categorization
- 💬 **Comment Suggestions**: 3 context-aware engagement comments
- 📊 **Metric Extraction**: Captures likes, comments, shares, and more
- 🔗 **Link Detection**: Finds newsletters and external references

### 🎯 **User-Friendly Interface**
- 🔘 **One-Click Saving**: Two buttons on every LinkedIn post
  - 🔖 **Save Post** - Full AI processing pipeline
  - 💬 **Post Comment** - AI comment suggestions
- 🎨 **Modern Design**: Clean, professional interface
- 🔔 **Smart Notifications**: Real-time feedback on actions
- 📱 **Responsive**: Works seamlessly across screen sizes

### 📊 **Google Sheets Integration**
- 📁 **Auto-Organization**: Creates folders and sheets automatically
- 📋 **Structured Data**: 10+ columns of organized information
- 🔄 **Real-Time Updates**: Instant logging after each save
- 📈 **Easy Analysis**: Built-in formatting and sorting
- 💾 **Export Ready**: CSV/Excel compatible

### 🛠 **Robust & Reliable**
- ✅ **Comprehensive Error Handling**: Graceful failure recovery
- 🔄 **Health Monitoring**: Periodic backend connectivity checks
- 💪 **Retry Logic**: Automatic retry on transient failures
- 📝 **Detailed Logging**: Console logs for debugging
- 🔒 **Secure**: No data collection, fully private

### ⚡ **Enterprise Ready**
- 🌐 **Custom Deployment**: Deploy your own backend
- 🔑 **API Key Management**: Use your own Gemini API keys
- 🎛 **Configurable**: Flexible settings for any workflow
- 📊 **Scalable**: Handles high-volume curation
- 🔐 **Private**: Keep all data within your infrastructure

---

## 🚀 Quick Start

### **One-Command Installation**

#### Mac/Linux:
```bash
git clone https://github.com/AJ141181/LinkedIn-AI-Assistant.git
cd LinkedIn-AI-Assistant
./setup.sh
```

#### Windows:
```batch
git clone https://github.com/AJ141181/LinkedIn-AI-Assistant.git
cd LinkedIn-AI-Assistant
setup.bat
```

The automated setup script will:
1. ✅ Check prerequisites (Python, pip)
2. 📦 Install backend dependencies
3. ⚙️ Create configuration files
4. 🧪 Test backend connectivity
5. 📖 Guide you through extension installation

### **Extension Installation (2 minutes)**

1. **Load Extension**:
   - Open Chrome → `chrome://extensions/`
   - Enable "Developer Mode" (top right)
   - Click "Load unpacked" → Select `frontend/` folder

2. **Configure** (Optional):
   - Right-click extension icon → Options
   - Works out-of-the-box with defaults!

3. **Start Curating**:
   - Visit [LinkedIn Feed](https://linkedin.com/feed)
   - Click 🔖 on any post to save it!

---

## 🎬 Demo

### Saving a Post

```
1. Browse LinkedIn feed
2. Click 🔖 "Save Post" button
3. See loading indicator (2-3 seconds)
4. ✅ Success notification appears
5. Check Google Sheets for saved data!
```

### Using AI Comments

```
1. Click 💬 "Post Comment" on a post
2. Click extension icon in toolbar
3. See 3 AI-generated comment suggestions
4. Edit if desired
5. Click "Post This"
6. Comment appears in LinkedIn's comment box!
```

### Example Output

**Saved Post Data**:
- **Author**: Sarah Johnson
- **Summary**: "Discussion about the future of AI in marketing, highlighting personalization trends"
- **Tags**: #AI #Marketing #Personalization #DigitalMarketing #FutureTrends
- **Comments**:
  1. "Fascinating insights! How do you see AI personalization evolving in the next 2-3 years?"
  2. "This aligns with what we're seeing in our campaigns. The data-driven approach is key."
  3. "Great perspective! Would love to hear more about practical implementation strategies."
- **Metrics**: 1,247 likes • 89 comments • 234 shares
- **URL**: Direct link to original post

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Chrome Extension (Frontend)              │
│                  Settings • Popup • Content Scripts         │
├─────────────────────────────────────────────────────────────┤
                          HTTPS API
├─────────────────────────────────────────────────────────────┤
│               Flask Backend (Google Cloud Run)              │
│              Root Agent → Pipeline Orchestration            │
├─────────────────────────────────────────────────────────────┤
│  Curator → Summarizer → Tagger → Commentor → Organizer    │
│    ↓          ↓           ↓          ↓            ↓         │
│  Metadata   Gemini AI   Gemini AI  Gemini AI  Sheets API   │
└─────────────────────────────────────────────────────────────┘
```

### Agent Pipeline

1. **Curator Agent**: Extracts and structures post metadata
2. **Summarizer Agent**: Generates concise summaries (Gemini 1.5 Pro)
3. **Tagger Agent**: Creates relevant hashtags (Gemini 1.5 Pro)
4. **Commentor Agent**: Suggests engagement comments (Gemini 1.5 Pro)
5. **Organizer Agent**: Logs data to Google Sheets

---

## 📦 Installation

### Prerequisites

- **Python 3.8+** - [Download](https://python.org/downloads/)
- **Chrome/Edge Browser** - Latest version
- **Google Gemini API Key** - [Get Free Key](https://makersuite.google.com/app/apikey)
- **Google Service Account** (Optional) - For Sheets integration

### Detailed Installation

See **[INSTALL.md](INSTALL.md)** for:
- Step-by-step setup guide
- Google Cloud configuration
- Service account setup
- Troubleshooting common issues
- Alternative installation methods

### Quick Manual Setup

```bash
# 1. Clone repository
git clone https://github.com/AJ141181/LinkedIn-AI-Assistant.git
cd LinkedIn-AI-Assistant

# 2. Install dependencies
pip install -r requirements.txt

# 3. Configure environment
cp .env.example .env
# Edit .env and add your GOOGLE_API_KEY

# 4. Run backend
python backend/main.py

# 5. Load extension in Chrome
# chrome://extensions → Developer Mode → Load unpacked → Select frontend/
```

---

## 📚 Documentation

### 📖 **User Guides**
- **[Installation Guide](INSTALL.md)** - Complete setup instructions
- **[User Guide](USER_GUIDE.md)** - Features, tips, and best practices
- **[Deployment Guide](DEPLOYMENT.md)** - Cloud deployment instructions

### 🔧 **Technical Docs**
- **[API Reference](API.md)** - Backend endpoints and schemas
- **[Architecture](ARCHITECTURE.md)** - System design and data flow
- **[Contributing](CONTRIBUTING.md)** - How to contribute

### 💡 **Quick Links**
- [Troubleshooting](INSTALL.md#troubleshooting)
- [FAQ](USER_GUIDE.md#faq)
- [Best Practices](USER_GUIDE.md#best-practices)
- [Advanced Usage](USER_GUIDE.md#advanced-usage)

---

## 🎨 What's New in v2.0

### 🎉 Major Improvements

✨ **Easy Installation**:
- Automated setup scripts for all platforms
- Interactive onboarding flow
- Visual settings configuration
- One-click extension loading

⚙️ **Settings & Configuration**:
- Beautiful options page
- Backend URL customization
- API key management
- Notification preferences
- Connection health testing

🔔 **Enhanced User Experience**:
- Real-time notifications
- Improved error messages
- Loading states and feedback
- Welcome page for new users
- Better button styling

🛠 **Robustness**:
- Comprehensive error handling
- Automatic health monitoring
- Retry logic for failed requests
- Detailed console logging
- Graceful degradation

📦 **Developer Experience**:
- Automated setup scripts
- Detailed documentation
- Modular code structure
- Easy customization
- Cloud deployment ready

---

## 🔧 Configuration

### Extension Settings

Access via: Extension Icon → Right-click → Options

**Backend Configuration**:
- Set custom backend URL
- Test connection status
- View backend health

**API Keys** (Optional):
- Google Gemini API key
- Service account email
- Higher rate limits with personal keys

**Preferences**:
- Enable/disable notifications
- Auto-save settings (coming soon)
- Custom workflows

### Environment Variables

Create `.env` file in project root:

```env
# Required
GOOGLE_API_KEY=your_gemini_api_key_here

# Optional
PORT=8080
FLASK_ENV=production
BACKEND_URL=http://localhost:8080
```

---

## 🌐 Deployment

### Local Development

```bash
python backend/main.py
# Runs on http://localhost:8080
```

### Google Cloud Run (Production)

```bash
# Build and deploy
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/linkedin-curator
gcloud run deploy linkedin-curator \
  --image gcr.io/YOUR_PROJECT_ID/linkedin-curator \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for detailed instructions.

### Live Backend

Default hosted backend (free to use):
```
https://linkedin-curator-198258385336.us-central1.run.app
```

---

## 🛠 Tech Stack

### Frontend
- **Chrome Extension** (Manifest v3)
- **Vanilla JavaScript** (ES6+)
- **Chrome APIs**: Storage, Notifications, Scripting
- **HTML/CSS**: Modern responsive design

### Backend
- **Python 3.12** with Flask
- **Google ADK** for agent orchestration
- **Google Gemini 1.5 Pro** for AI generation
- **Google Sheets API** for data logging
- **Google Drive API** for folder management
- **Pydantic** for data validation

### Infrastructure
- **Google Cloud Run** (serverless containers)
- **Docker** for containerization
- **GitHub** for version control
- **Chrome Web Store** (coming soon)

---

## 📊 Project Structure

```plaintext
LinkedinCuratorAI/
├── frontend/                 # Chrome Extension
│   ├── manifest.json        # Extension configuration
│   ├── content.js           # LinkedIn page injection
│   ├── background.js        # Service worker
│   ├── options.html/js      # Settings page (NEW!)
│   ├── welcome.html         # Onboarding page (NEW!)
│   ├── popup-comment.html   # Comment suggestions
│   └── icons/               # Extension icons
│
├── backend/                  # Flask API + Agents
│   ├── main.py              # Flask server
│   ├── root_agent.py        # Pipeline orchestrator
│   ├── gemini_config.py     # Gemini AI setup
│   └── agents/              # Individual agents
│       ├── curator_agent.py
│       ├── summarizer_agent.py
│       ├── tagger_agent.py
│       ├── comment_agent.py
│       └── organizer_agent.py
│
├── setup.sh                 # Mac/Linux setup (NEW!)
├── setup.bat                # Windows setup (NEW!)
├── requirements.txt         # Python dependencies
├── Dockerfile               # Container config
├── INSTALL.md               # Installation guide (NEW!)
├── USER_GUIDE.md            # User manual (NEW!)
└── README.md                # This file
```

---

## 🎯 Use Cases

### Content Researchers
- Track industry trends
- Monitor competitor content
- Build inspiration library
- Analyze viral patterns

### Marketing Professionals
- Curate campaign ideas
- Track competitor strategies
- Identify trending topics
- Build content calendars

### Business Development
- Monitor prospect activity
- Track decision-maker posts
- Research company updates
- Identify opportunities

### Recruiters
- Follow thought leaders
- Track candidate activity
- Research company culture
- Identify hiring trends

### Content Creators
- Find inspiration
- Analyze successful posts
- Track engagement patterns
- Research trending topics

---

## 🔒 Privacy & Security

- ✅ **No Data Collection**: We don't track or store your data
- ✅ **Local Storage**: Settings stored only in your browser
- ✅ **Your Google Account**: Sheets data stays in your Drive
- ✅ **Open Source**: Full code transparency
- ✅ **Secure APIs**: HTTPS-only communication
- ✅ **No Credentials**: Never asks for LinkedIn password

---

## 🤝 Contributing

We welcome contributions! See **[CONTRIBUTING.md](CONTRIBUTING.md)** for guidelines.

**Ways to contribute**:
- 🐛 Report bugs
- 💡 Suggest features
- 📝 Improve documentation
- 🔧 Submit pull requests
- ⭐ Star the repository

---

## 🗺 Roadmap

### Coming Soon

- [ ] Chrome Web Store publication
- [ ] Auto-save for liked posts
- [ ] Weekly trend digest emails
- [ ] Analytics dashboard
- [ ] Notion integration
- [ ] Multiple language support
- [ ] Advanced filtering options
- [ ] Bulk export features

### Future Ideas

- Mobile app version
- Slack/Teams integration
- Custom AI prompt templates
- Collaboration features
- Advanced analytics
- API for third-party tools

---

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

**TL;DR**: Free to use, modify, and distribute. Give credit where due.

---

## 🙏 Acknowledgments

- **Google ADK Team** - For the excellent agent framework
- **Google Gemini** - For powerful AI capabilities
- **Open Source Community** - For inspiration and tools
- **Beta Testers** - For valuable feedback

---

## 📞 Support

### Getting Help

- 📖 **Documentation**: Start with [INSTALL.md](INSTALL.md)
- 🐛 **Bug Reports**: [GitHub Issues](https://github.com/AJ141181/LinkedIn-AI-Assistant/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/AJ141181/LinkedIn-AI-Assistant/discussions)
- 📧 **Email**: support@linkedincurator.ai

### Useful Resources

- [Installation Troubleshooting](INSTALL.md#troubleshooting)
- [User FAQ](USER_GUIDE.md#faq)
- [API Documentation](API.md)
- [Cloud Deployment](DEPLOYMENT.md)

---

<div align="center">

**Made with ❤️ for LinkedIn power users**

[⭐ Star this repo](https://github.com/AJ141181/LinkedIn-AI-Assistant) •
[🐛 Report bug](https://github.com/AJ141181/LinkedIn-AI-Assistant/issues) •
[💡 Request feature](https://github.com/AJ141181/LinkedIn-AI-Assistant/issues/new)

</div>
