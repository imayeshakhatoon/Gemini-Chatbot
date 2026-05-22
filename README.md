# 💎 Gemini Chatbot

A full-stack AI chatbot powered by Google Gemini, with a stunning dark futuristic frontend and Node.js/Express backend.

## 🚀 Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Add your Gemini API Key
Open the `.env` file and replace the placeholder with your actual key:
```
GEMINI_API_KEY=your_actual_gemini_api_key_here
PORT=3000
```

> 🔑 Get your Gemini API key at: https://aistudio.google.com/apikey

### 3. Start the server
```bash
# Production
npm start

# Development (with auto-restart)
npm run dev
```

### 4. Open in browser
```
http://localhost:3000
```

---

## 📁 Project Structure
```
gemini-chatbot/
├── server.js          # Node.js/Express backend
├── package.json       # Dependencies
├── .env               # API key (DO NOT commit this!)
└── public/
    └── index.html     # Frontend UI
```

## ✨ Features
- 🔮 Multi-turn conversation memory per session
- 🎨 Stunning dark futuristic UI
- ⌨️ Markdown & code formatting in responses
- 🔄 New Chat button to reset conversation
- 💡 Suggestion chips for quick start
- 📱 Fully responsive for mobile

## 🔧 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/chat` | Send a message, get Gemini response |
| POST | `/api/clear` | Clear conversation history |
| GET | `/api/health` | Server health check |
