# 📧 Visual Email Template Builder & Sender

A full-stack, no-code visual email template builder and sender. Designed for non-technical users (managers, supervisors, marketers) to **design, save, and send** custom HTML emails — without writing a single line of code.

<p align="center">
  <img src="docs/screenshots/saved-templates.png" alt="Saved Templates Dashboard" width="90%" />
</p>

<p align="center">
  <img src="docs/screenshots/template-selector.png" alt="Template Selector" width="90%" />
</p>

---

## ✨ Features

- 🎨 **Drag-and-Drop Editor** — Powered by [Unlayer](https://unlayer.com), design emails visually with blocks, images, buttons, and text
- 📁 **14 Pre-built Templates** — Newsletter, eCommerce, Promo, Transactional, Event templates ready to customize
- 💾 **Save & Re-edit** — Templates stored in MongoDB with full design JSON, reloadable into the editor anytime
- 📤 **Send Emails** — Securely send via [Resend](https://resend.com) API (key stays server-side only)
- 🔑 **Developer API** — Generate API keys to programmatically send templates with dynamic variables from your own apps
- 🧪 **Mock Mode** — No API key? Emails get logged to the terminal for local testing
- 📱 **Responsive UI** — Clean glassmorphism design with Plus Jakarta Sans typography

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19 (Vite), react-email-editor (Unlayer), Axios, Lucide React |
| **Backend** | Node.js, Express |
| **Database** | MongoDB + Mongoose (auto-fallback to in-memory store if MongoDB is offline) |
| **Email** | Resend SDK |

---

## 📁 Project Structure

```
email-design/
├── backend/
│   ├── .env.example          # Environment variable template
│   ├── package.json          # Backend dependencies
│   └── server.js             # Express server, Mongoose schemas, API routes
├── frontend/
│   ├── src/
│   │   ├── App.jsx           # Navigation & routing shell
│   │   ├── EditorPage.jsx    # Visual editor + template selector
│   │   ├── TemplateList.jsx  # Saved templates dashboard
│   │   ├── ApiKeyManager.jsx # Developer API key management
│   │   ├── prebuiltTemplates.js  # 14 pre-built Unlayer template designs
│   │   ├── index.css         # Global design system (glassmorphism theme)
│   │   └── main.jsx          # React entry point
│   ├── index.html            # HTML entry with web fonts
│   ├── vite.config.js        # Vite config with API proxy
│   └── .env.example          # Frontend env template (optional Unlayer Project ID)
├── docs/screenshots/         # App screenshots
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ ([download](https://nodejs.org))
- **MongoDB** running locally on port `27017` *or* a [MongoDB Atlas](https://www.mongodb.com/atlas) connection URI
  > 💡 **No MongoDB installed?** The app will still run! It auto-falls back to an in-memory store (data resets on server restart).

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/email-design.git
cd email-design
```

### 2. Set up the Backend

```bash
cd backend
npm install
```

Create your environment file:

```bash
# macOS/Linux
cp .env.example .env

# Windows (PowerShell)
copy .env.example .env
```

Edit `.env` with your settings:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/email-builder
RESEND_API_KEY=re_your_api_key_here
```

> 💡 **No Resend API key?** Leave it as-is. The app runs in **Mock Mode** — sent emails get logged to the backend terminal so you can inspect the HTML output without configuring any email service.

Start the backend:

```bash
npm run dev
```

The API server will start at **`http://localhost:5000`**

### 3. Set up the Frontend

Open a **new terminal** window:

```bash
cd frontend
npm install
```

*(Optional)* To unlock 100+ Unlayer stock templates, create a `.env` file:

```bash
# macOS/Linux
cp .env.example .env

# Windows (PowerShell)
copy .env.example .env
```

And add your [Unlayer](https://unlayer.com) Project ID:

```env
VITE_UNLAYER_PROJECT_ID=your_project_id
```

Start the frontend:

```bash
npm run dev
```

Open your browser at **`http://localhost:5173`**

---

## 🧪 Usage Guide

### Design & Save Templates
1. Click **New Email** in the navigation bar
2. Choose from 14 pre-built starter templates or start with a **Blank Canvas**
3. Drag and drop elements in the visual editor — text, images, buttons, columns
4. Enter a template name in the left sidebar
5. Click **Save Design** to store it in the database

### Edit Existing Templates
1. Go to **Saved Templates** to see all your designs
2. Click any template card (or the **Edit** button) to reload it in the editor
3. Make changes and click **Update Design**

### Send Test Emails
1. Inside the editor, fill in the **Test Delivery** section in the sidebar:
   - **Recipient Email** — where to send
   - **Email Subject** — the subject line
2. Click **Send Test Email**
   - 📧 **With Resend API key:** Email is delivered via Resend
   - 🧪 **Without API key (Mock Mode):** Email HTML is printed to the backend terminal

### Developer API (Programmatic Sending)
1. Navigate to **Developer API** in the navigation bar
2. Generate an API key and copy it (shown only once!)
3. Send emails programmatically:

```bash
curl -X POST http://localhost:5000/api/public/send \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "templateName": "Weekly Update",
    "to": "customer@example.com",
    "subject": "Your Weekly Newsletter",
    "variables": {
      "customer_name": "John Doe",
      "discount_percentage": "20%"
    }
  }'
```

Use `{{variable_name}}` placeholders in your template designs — they get replaced dynamically at send time.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/templates` | List all saved templates (metadata only) |
| `POST` | `/api/templates` | Save a new template |
| `GET` | `/api/templates/:id` | Get full template details |
| `PUT` | `/api/templates/:id` | Update an existing template |
| `DELETE` | `/api/templates/:id` | Delete a template |
| `POST` | `/api/send` | Send email (internal, from the editor UI) |
| `GET` | `/api/keys` | List all API keys |
| `POST` | `/api/keys` | Generate a new API key |
| `DELETE` | `/api/keys/:id` | Revoke an API key |
| `POST` | `/api/public/send` | Send email via API key (external/programmatic) |

---

## 🔧 Environment Variables

### Backend (`backend/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: `5000`) |
| `MONGO_URI` | No | MongoDB connection string (default: `mongodb://localhost:27017/email-builder`) |
| `RESEND_API_KEY` | No | [Resend](https://resend.com) API key for email delivery. Leave blank for Mock Mode |

### Frontend (`frontend/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_UNLAYER_PROJECT_ID` | No | [Unlayer](https://unlayer.com) Project ID for additional stock templates |

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).
