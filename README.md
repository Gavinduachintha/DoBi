# DoBi

<p align="center">
  <img src="https://img.shields.io/badge/Discord-Bot-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord Bot" />
  <img src="https://img.shields.io/badge/Node.js-JavaScript-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js JavaScript" />
  <img src="https://img.shields.io/badge/Express-API-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express API" />
</p>

<p align="center">
  <strong>A sleek Discord bot with GitHub integration for profile lookups, repository browsing, and simple API access.</strong>
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-environment-variables">Environment</a> •
  <a href="#-discord-commands">Commands</a> •
  <a href="#-api-endpoints">API</a>
</p>

---

## ✨ Features

- 🤖 **Discord Bot Integration** — interact with GitHub data directly from Discord
- 👤 **GitHub Profile Lookup** — fetch user status, bio, followers, and public repository count
- 📦 **Repository Browser** — list repositories with direct GitHub links
- 🔐 **Bearer Token Authentication** — secure API access for protected endpoints
- 🏥 **Health Check Endpoint** — simple status endpoint for monitoring
- 🎨 **Rich Discord Embeds** — clean, readable responses in chat

---

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- npm 7+
- A Discord bot token
- A GitHub Personal Access Token

### Installation

```bash
git clone https://github.com/Gavinduachintha/DoBi.git
cd DoBi
npm install
```

### Run the app

```bash
node server.js
```

---

## ⚙️ Environment Variables

Create a `.env` file in the project root:

```env
DISCORD_TOKEN=your_discord_bot_token_here
GITHUB_API_KEY=your_github_personal_access_token_here
BASE_URL=http://localhost:3000
```

| Variable | Description | Required |
|---|---|---|
| `DISCORD_TOKEN` | Discord bot token from the Discord Developer Portal | Yes |
| `GITHUB_API_KEY` | GitHub Personal Access Token | Yes |
| `BASE_URL` | Public base URL used for Discord login links and the GitHub OAuth callback; defaults to `http://localhost:3000` for local development | No |

For deployment, set `BASE_URL` to the app's public origin and configure the GitHub OAuth app callback URL as `${BASE_URL}/auth/github/callback`.

---

## 💬 Discord Commands

| Command | Description |
|---|---|
| `!ping` | Check whether the bot is responsive |
| `!repos` | Show your GitHub repositories |
| `!status` | Show your GitHub profile status |

---

## 🔌 API Endpoints

### `GET /`
Health check endpoint.

### `GET /checkGithubConnection`
Verifies GitHub authentication and returns the authenticated user profile.

**Header:**
```http
Authorization: Bearer YOUR_GITHUB_TOKEN
```

### `GET /displayUser`
Returns detailed GitHub user profile information.

### `GET /displayRepos`
Returns repositories for the authenticated user.

---

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Bot Library:** discord.js
- **HTTP Client:** Axios
- **Config:** dotenv

---

## 📁 Project Structure

```text
DoBi/
├── src/
│   ├── app.js
│   ├── bot.js
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   └── services/
├── server.js
├── package.json
└── README.md
```

---

## 📦 Deployment

### PM2

```bash
npm install -g pm2
pm2 start server.js --name dobi
pm2 save
pm2 startup
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a pull request

---

## 📄 License

This project is licensed under the ISC License.

---

<p align="center">
  Made with ❤️ by <strong>Gavi</strong>
</p>
