# 📊 Portfolio & Activity Tracker

A modern, full-stack web application for managing your professional portfolio, daily activities, goals, and tracking productivity. Built with Node.js, Express, and TailwindCSS.

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-green)
![Express](https://img.shields.io/badge/Express-4.18-blue)

## ✨ Features

### 📱 Portfolio Management
- **Profile Management** - Upload profile picture, add bio, title
- **Skills Showcase** - Add and manage your technical skills
- **Work Experience** - Timeline-based work history
- **Education** - Track degrees and certifications
- **Projects Portfolio** - Showcase your projects with links
- **Certifications & Awards** - Display professional credentials

### 📈 Activity Tracking
- **Daily Activities** - Track activities with categories (Work, Study, Personal, Health)
- **Goals Management** - Create, track, and mark goals as complete
- **Progress Tracking** - Visual representation of completed goals
- **Date-based Logging** - Activities timestamped automatically

### 🔧 Advanced Features
- **📊 Analytics Dashboard** - Interactive charts showing activity breakdown and goal progress
- **🔍 Search & Filter** - Real-time search across all activities and projects
- **💾 Backup & Restore** - Download backups, restore from previous exports
- **🔔 Smart Reminders** - Browser notifications for pending goals
- **⭐ GitHub Integration** - Import projects directly from GitHub
- **📥 PDF Export** - Download entire portfolio as PDF
- **🔗 Shareable Links** - Generate shareable portfolio links
- **🌙 Dark Mode** - Beautiful dark theme support
- **💫 Auto-Save** - Real-time data persistence to server

### 💾 Data Persistence
- **Hybrid Storage** - Server (Node.js) + Browser localStorage
- **JSON-based** - Easy backup and restore
- **Auto-sync** - Changes sync automatically to server

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **TailwindCSS** - Utility-first CSS framework
- **Feather Icons** - Beautiful SVG icons
- **Chart.js** - Data visualization
- **HTML2PDF** - PDF generation

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **File System (fs)** - Data persistence

## 📦 Installation

### Prerequisites
- Node.js 14+ and npm

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/portfolio-tracker.git
cd portfolio-tracker/ajay
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the server**
```bash
node server.js
```

4. **Open in browser**
```
http://localhost:3000
```

## 🚀 Usage

### Add Your Profile
- Click on profile name to edit
- Upload profile picture using camera icon
- Add your bio and professional title

### Track Activities
- Enter activity in the input field
- Select category (Work, Study, Personal, Health)
- Click "Add Activity" - auto-saves to server
- Mark complete with ✓ or delete with 🗑️

### Manage Goals
- Type your goal and click "Add Goal"
- Check off completed goals
- View completion rate in Analytics

### Add Social Links
- Enter GitHub, LinkedIn, Twitter, Email links
- Links become clickable buttons in profile section

### Export & Share
- **📥 PDF** - Download entire portfolio as PDF
- **🔗 Share** - Generate shareable link
- **💾 Backup** - Download data as JSON
- **Restore** - Upload previous backup file

### GitHub Integration
- Click **⭐ GitHub** button
- Enter your GitHub username
- Browse your repositories
- Import projects with one click

## 📊 API Endpoints

### Save Data
```bash
POST /api/save
Content-Type: application/json

{
  "profile": { "name": "Ajay", "title": "Developer", ... },
  "activities": [ ... ],
  "goals": [ ... ],
  ...
}
```

### Load Data
```bash
GET /api/load

Response: { portfolio data as JSON }
```

## 🎨 Features Breakdown

### Analytics Dashboard
- Total activities count
- Completed vs pending goals
- Skills inventory
- Projects showcase
- Visual pie charts by category

### Search & Filter
- Real-time search across all items
- Filter activities by keyword
- Find projects instantly

### Backup System
- Download timestamped backups
- Restore any previous version
- All data local to your device

### Reminders
- Enable browser notifications
- Set reminder time (hours before deadline)
- Select specific goals to track
- Recurring notifications

## 📁 Project Structure

```
portfolio-tracker/
├── ajay/
│   ├── index.html         # Main application (HTML, CSS, JS)
│   ├── server.js          # Express backend
│   ├── package.json       # Dependencies
│   ├── data.json          # Server-side data storage
│   └── node_modules/      # Dependencies
├── README.md              # Documentation
└── .gitignore            # Git ignore rules
```

## 🔐 Security & Privacy

- All data stored locally on your device
- No external API calls (except GitHub)
- Backups encrypted and stored locally
- No tracking or analytics

## 🌐 Deployment

### Deploy to Heroku (Free tier)
```bash
npm install -g heroku-cli
heroku login
heroku create your-app-name
git push heroku main
heroku open
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
# Follow prompts
```

## 📝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 💡 Future Enhancements

- [ ] User authentication & cloud sync
- [ ] Mobile app version
- [ ] Team collaboration features
- [ ] Calendar integration
- [ ] Email notifications
- [ ] Data export as CSV
- [ ] Budget tracking module
- [ ] Habit tracking

## 🤝 Support

Have questions or found a bug? Please open an [Issue](https://github.com/yourusername/portfolio-tracker/issues)

## 👨‍💻 About

Built with ❤️ by Ajay Arjilli as a full-stack portfolio project.

## 📮 Contact

- **Email** - your-email@example.com
- **LinkedIn** - [Your LinkedIn](https://linkedin.com/in/your-profile)
- **GitHub** - [Your GitHub](https://github.com/yourusername)

---

Made with 💻 and ☕
