# 📧 Visual Email Template Builder & Sender

A full-stack, no-code visual email template builder and sender. Design, save, and send custom HTML emails — without writing a single line of code.

<p align="center">
  <img src="docs/screenshots/saved-templates.png" alt="Saved Templates Dashboard" width="90%" />
</p>

<p align="center">
  <img src="docs/screenshots/template-selector.png" alt="Template Selector" width="90%" />
</p>

---

## ✨ Features

- 🎨 **Drag-and-Drop Editor** — Visual email design powered by [Unlayer](https://unlayer.com)
- 📁 **14 Pre-built Templates** — Newsletter, eCommerce, Promo, Event & more
- 💾 **Save & Re-edit** — Templates stored in MongoDB, reloadable anytime
- 📤 **Send Emails** — Via [Resend](https://resend.com) API (or Mock Mode for testing)
- 🔑 **Developer API** — Generate API keys to send templates programmatically
- 📱 **Responsive UI** — Glassmorphism design with Plus Jakarta Sans typography

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19 (Vite), react-email-editor (Unlayer), Axios, Lucide React |
| **Backend** | Node.js, Express |
| **Database** | MongoDB + Mongoose (auto-fallback to in-memory if unavailable) |
| **Email** | Resend SDK |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** v18+ ([download](https://nodejs.org))
- **MongoDB** — optional, app falls back to in-memory store if unavailable

### Setup

```bash
# Clone
git clone https://github.com/Rimy14/email-design.git
cd email-design

# Backend
cd backend
npm install
cp .env.example .env      # then edit .env with your settings (see below)
npm run dev

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 🔧 Environment Variables

### Backend (`backend/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: `5000`) |
| `MONGO_URI` | No | MongoDB connection string (default: `mongodb://localhost:27017/email-builder`) |
| `RESEND_API_KEY` | No | Your [Resend](https://resend.com) API key. Leave blank for **Mock Mode** — emails get logged to the terminal instead |

### Frontend (`frontend/.env`) — Optional

| Variable | Description |
|----------|-------------|
| `VITE_UNLAYER_PROJECT_ID` | [Unlayer](https://unlayer.com) Project ID to unlock 100+ stock templates |

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).
