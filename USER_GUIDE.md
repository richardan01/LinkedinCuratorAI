# LinkedIn Curator AI - User Guide

Your complete guide to mastering AI-powered LinkedIn content curation.

## 📖 Table of Contents

1. [Getting Started](#getting-started)
2. [Core Features](#core-features)
3. [Extension Settings](#extension-settings)
4. [Best Practices](#best-practices)
5. [Advanced Usage](#advanced-usage)
6. [Tips & Tricks](#tips--tricks)
7. [FAQ](#faq)

---

## 🎯 Getting Started

### First Time Setup

After installing the extension (see [INSTALL.md](INSTALL.md)), you'll see:

1. **Welcome Page**: Opens automatically on first install
2. **Settings Page**: Configure your preferences
3. **New Buttons**: Appear on every LinkedIn post

### Quick Tour

**On LinkedIn Feed**: You'll see two new buttons on each post:
- 🔖 **Save Post** - Curate and process with AI
- 💬 **Post Comment** - Get AI comment suggestions

**In Extension Popup**: Click the extension icon to:
- View recent activity
- Access comment suggestions
- Open settings

---

## 🎨 Core Features

### 1. Smart Post Saving

Save LinkedIn posts with automatic AI processing.

**How to use**:
1. Browse your LinkedIn feed
2. Find an interesting post
3. Click the **🔖 Save Post** button
4. Wait 2-3 seconds for processing
5. See success confirmation

**What happens**:
- Post content extracted
- Author information captured
- Engagement metrics recorded (likes, comments, shares)
- AI generates summary
- AI creates relevant hashtags
- AI suggests 3 engagement comments
- Everything logged to Google Sheets

**Use cases**:
- Research competitor content
- Track industry trends
- Build content inspiration library
- Monitor influencer posts
- Analyze viral content patterns

### 2. AI Comment Suggestions

Get intelligent, context-aware comment suggestions.

**How to use**:
1. Find a post you want to comment on
2. Click **💬 Post Comment** button
3. Click the extension icon in your toolbar
4. Review 3 AI-generated suggestions
5. Edit if desired
6. Click "Post This"
7. Comment appears in LinkedIn's comment box
8. Review and submit

**Comment types**:
- **Thoughtful questions** - Engage the author
- **Value-adding insights** - Share your perspective
- **Supportive feedback** - Encourage and build relationships

**Customization**:
- Edit any suggestion before posting
- Mix and match parts from different suggestions
- Use as inspiration for your own comments

### 3. Automatic Google Sheets Logging

All saved posts are automatically organized in Google Sheets.

**Sheet structure**:
- **Folder**: "F_LinkedIn_AI_Curation" (auto-created)
- **Sheet**: "S_LinkedIn_AI_Curation" (auto-created)

**Columns**:
1. **Timestamp** - When you saved the post
2. **Author** - Post author's name
3. **Summary** - AI-generated summary
4. **Tags** - Relevant hashtags
5. **Likes** - Number of likes
6. **Comments** - Number of comments
7. **Reposts** - Number of shares/reposts
8. **Followers** - Author's follower count
9. **URL** - Direct link to post
10. **Other Sources** - Newsletter links, external URLs

**Sheet features**:
- Automatic text wrapping for readability
- Sorted by most recent first
- Easy filtering and analysis
- Export to CSV/Excel for further analysis

### 4. Browser Notifications

Stay informed with real-time notifications.

**Notification types**:
- ✅ Post saved successfully
- ❌ Save failed (with error details)
- 💬 Comments generated
- ⚙️ Settings updated
- 🔄 Extension updated

**Configuration**:
- Enable/disable in settings
- Customize notification behavior
- Choose notification duration

---

## ⚙️ Extension Settings

Access settings by:
- Right-clicking the extension icon → Options
- Clicking the gear icon in the extension popup

### Backend Configuration

**Backend URL**:
- **Default**: `https://linkedin-curator-198258385336.us-central1.run.app`
- **Custom**: Enter your own deployed backend
- **Local**: `http://localhost:8080` for development

**When to change**:
- Using your own backend deployment
- Testing locally
- Custom enterprise deployment

### API Keys (Optional)

**Google Gemini API Key**:
- Optional - backend has default key
- Get your own for higher rate limits
- Free tier: 60 requests/minute
- [Get API key here](https://makersuite.google.com/app/apikey)

**Why use your own**:
- Higher rate limits
- More control
- No sharing with other users
- Better performance during peak times

### Preferences

**Notifications**:
- ☑️ Show notifications (recommended)
- ☐ Silent mode - no notifications

**Auto-Save** (Coming Soon):
- ☐ Auto-save liked posts
- ☐ Auto-save posts you comment on
- ☐ Auto-save from specific authors

### Connection Testing

**Test Connection Button**:
- Verifies backend accessibility
- Shows connection status:
  - ✅ Green = Connected
  - ❌ Red = Connection failed
  - ⏳ Yellow = Checking...

**Troubleshooting**:
- If red: Check backend URL
- If timeout: Check internet connection
- If 404: Backend might be down

---

## 💡 Best Practices

### Content Curation Strategy

**1. Define Your Goals**:
- Industry research?
- Competitor analysis?
- Content inspiration?
- Engagement tracking?

**2. Curate Selectively**:
- Save quality over quantity
- Focus on posts relevant to your goals
- Use tags for organization

**3. Regular Review**:
- Weekly review of saved posts
- Identify trends and patterns
- Extract actionable insights

### Effective Commenting

**1. Use AI as a Starting Point**:
- Don't copy-paste blindly
- Personalize suggestions
- Add your unique perspective

**2. Engage Authentically**:
- Add specific details
- Share relevant experiences
- Ask thoughtful questions

**3. Build Relationships**:
- Follow up on conversations
- Reference previous discussions
- Be consistent in your engagement

### Data Management

**1. Organize Your Sheet**:
- Add custom columns for your workflow
- Use filters to segment content
- Create pivot tables for analysis

**2. Regular Backups**:
- Download CSV exports monthly
- Keep local backups
- Archive old data

**3. Analysis & Insights**:
- Track trending topics via tags
- Identify top-performing content types
- Analyze engagement patterns

---

## 🚀 Advanced Usage

### Custom Backend Deployment

For advanced users wanting full control:

**Benefits**:
- No rate limits
- Full data privacy
- Custom modifications
- Enterprise features

**Steps**:
1. See `DEPLOYMENT.md` for instructions
2. Deploy to Google Cloud Run
3. Update extension settings with your URL
4. Use your own API keys

### Workflow Integration

**With Notion**:
1. Export Google Sheet to CSV
2. Import to Notion database
3. Create custom views and filters

**With Airtable**:
1. Connect Google Sheets to Airtable
2. Use Airtable automations
3. Build custom workflows

**With Zapier/Make**:
1. Set up Google Sheets trigger
2. Connect to your tools
3. Automate post-curation actions

### Bulk Operations

**Mass Curation**:
- Save multiple posts quickly
- Batch process with backend
- Export in bulk from Sheets

**Data Analysis**:
- Use Google Sheets formulas
- Create charts and graphs
- Track metrics over time

---

## 💎 Tips & Tricks

### Power User Shortcuts

1. **Quick Save**:
   - Save posts while scrolling
   - Use keyboard navigation
   - Don't wait for confirmation

2. **Comment Workflows**:
   - Generate comments for multiple posts
   - Switch between tabs
   - Queue comments for review

3. **Keyboard Navigation**:
   - `Ctrl/Cmd + Click` extension icon → Open in new tab
   - `F12` → Console for debugging
   - `Alt + Click` Save → Silent save (no notification)

### Hidden Features

**Developer Mode**:
- Open browser console (F12)
- View detailed logs
- Debug issues
- See API responses

**Batch Processing**:
- Save multiple posts rapidly
- Backend queues requests
- Processes in order

**URL Extraction**:
- Automatically captures post URLs
- Includes newsletter links
- Grabs external references

### Optimization Tips

**Performance**:
- Close unused browser tabs
- Clear extension cache periodically
- Use latest Chrome version
- Keep extension updated

**Rate Limits**:
- Space out saves (2-3 seconds)
- Use own API key for heavy usage
- Monitor quota in Google Console

**Data Quality**:
- Verify post content before saving
- Check extracted metrics
- Review AI summaries for accuracy

---

## ❓ FAQ

### General Questions

**Q: Is this extension free?**
A: Yes! The extension is open-source and free. Google Gemini API has a free tier sufficient for most users.

**Q: Does it work on mobile?**
A: No, Chrome extensions only work on desktop browsers. Mobile support is planned.

**Q: Can I use it on private/InMail posts?**
A: Only works on public feed posts. Private posts cannot be accessed.

**Q: How many posts can I save?**
A: Unlimited! Limited only by API rate limits and Google Sheets capacity.

### Privacy & Security

**Q: Where is my data stored?**
A:
- Locally in your browser (settings)
- Your Google Sheets (curated data)
- Processed through Google Gemini API

**Q: Can others see my saved posts?**
A: No, unless you share your Google Sheet. Data is private to your account.

**Q: Is my LinkedIn account safe?**
A: Yes! The extension only reads public data, never posts without your explicit action.

**Q: What data is sent to the backend?**
A: Only post content, author, and engagement metrics. No personal info or credentials.

### Technical Questions

**Q: Why isn't my Google Sheet updating?**
A: Check service account credentials and sheet sharing permissions. See [INSTALL.md](INSTALL.md#google-sheets-not-working).

**Q: Can I customize the AI prompts?**
A: Yes, if you deploy your own backend. Edit prompt templates in `backend/agents/`.

**Q: How do I update the extension?**
A:
- For loaded unpacked: Pull latest code and reload
- For Web Store: Auto-updates

**Q: Can I contribute to the project?**
A: Absolutely! See `CONTRIBUTING.md` for guidelines.

### Troubleshooting

**Q: Buttons not showing on LinkedIn?**
A: Refresh the page, check extension is enabled, verify you're on `linkedin.com/feed`.

**Q: "Backend connection failed" error?**
A: Test connection in settings. Check backend URL and internet connection.

**Q: Comments not inserting into LinkedIn?**
A: Ensure you clicked "Post Comment" first, then used extension popup.

**Q: Google Sheets permission denied?**
A: Share your sheet with the service account email from `credentials.json`.

---

## 🎓 Learning Resources

### Video Tutorials (Coming Soon)

- Extension setup walkthrough
- Curating your first post
- Using AI comments effectively
- Advanced Google Sheets analysis

### Blog Posts

- "10 Ways to Use LinkedIn Curator AI"
- "Building a Content Research System"
- "Analyzing LinkedIn Trends with Data"

### Community

- **GitHub Discussions**: Share tips and ask questions
- **Issues**: Report bugs and request features
- **Pull Requests**: Contribute improvements

---

## 📊 Usage Statistics

Track your productivity:

**In Google Sheets**:
- Total posts saved
- Average posts per week
- Most active authors
- Trending topics (via tags)
- Engagement patterns

**Custom Formulas**:
```
=COUNTA(A:A)-1  // Total posts
=AVERAGE(E:E)   // Average likes
=COUNTIF(D:D,"*#AI*")  // Posts about AI
```

---

## 🎯 Next Steps

Now that you're a power user:

1. **Customize Your Workflow**: Adapt the tool to your needs
2. **Share With Team**: Help colleagues get set up
3. **Contribute Back**: Share improvements with the community
4. **Deploy Your Own**: Set up custom backend for your organization

---

## 🆘 Need More Help?

- **Installation Issues**: See [INSTALL.md](INSTALL.md)
- **Deployment**: See [DEPLOYMENT.md](DEPLOYMENT.md)
- **GitHub Issues**: [Report a problem](https://github.com/AJ141181/LinkedIn-AI-Assistant/issues)
- **Feature Requests**: [Suggest improvements](https://github.com/AJ141181/LinkedIn-AI-Assistant/issues/new)

---

Happy curating! 🚀
