# 🛍️ AI E-commerce Product Description Generator

An industry-standard, production-ready full-stack application that leverages open-source LLMs through an OpenAI-compatible SDK architecture. This project generates catchy, SEO-friendly product descriptions and structured feature lists based on user inputs.

## 🚀 Key Architectural Highlights (Interview-Ready)

*   **OpenAI SDK Abstracted Integration**: Built using the official `openai` Node.js client. The backend architecture is designed to swap providers (e.g., from OpenRouter/Llama-3 to official OpenAI GPT-4o) by changing a single environment variable, showcasing enterprise modularity.
*   **Security-First Architecture**: Strictly adheres to security guidelines by keeping API keys encapsulated in the Node.js backend using `.env` files. Zero leakage risk on frontend exposure.
*   **Modern Frontend Stack**: Built using Vite + React for lightning-fast development, leveraging modern hooks for state management and styled with utilities-driven Tailwind CSS.

---

## 🛠️ Tech Stack

*   **Frontend**: React (Vite), Tailwind CSS
*   **Backend**: Node.js, Express.js
*   **AI SDK Integration**: OpenAI NodeJS SDK
*   **LLM Provider**: OpenRouter API (`meta-llama/llama-3-8b-instruct:free`)

---

## 📂 Project Structure

```text
ecommerce-ai-generator/
├── backend/
│   ├── .env                 # Local secrets (Excluded from git)
│   ├── .gitignore           # Ignores node_modules & .env
│   ├── package.json
│   └── server.js            # Express server & OpenAI configuration
└── frontend/
    ├── src/
    │   ├── App.jsx          # Modern Tailwind-driven React UI
    │   ├── index.css
    │   └── main.jsx
    ├── tailwind.config.js
    └── package.json
```

---

## ⚙️ Setup and Installation

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org) installed.

### 2. Backend Installation & Environment Setup
Navigate to the backend directory:
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` directory and add your secret token:
```env
PORT=5000
OPENROUTER_API_KEY=your_actual_free_openrouter_api_key_here
```

Start the backend server:
```bash
node server.js
```
*The server will run on `http://localhost:5000`*

### 3. Frontend Installation
Open a new terminal session, navigate to the frontend directory:
```bash
cd frontend
npm install
```

Start the Vite development server:
```bash
npm run dev
```
*Open your browser and navigate to the local URL provided by Vite (usually `http://localhost:5173`)*

---

## 💡 Engineering Decisions Shared During Interviews

1.  **Why Vite instead of Create-React-App (CRA)?**
    CRA uses Webpack, which relies on a heavy crawl and build step during development. Vite leverages Native ESM and Esbuild, cutting initialization time to under a second and providing near-instantaneous Hot Module Replacement (HMR).
2.  **Why OpenRouter for a proof of concept?**
    It enables standard open-source API compliance identical to OpenAI’s REST contracts without incurring commercial platform debt. It serves as a seamless environment swap target for high-fidelity production testing.
3.  **Cross-Origin Resource Sharing (CORS)**
    Configured explicit CORS middleware inside Express to securely handle network fetches originating from the local isolated client instances (`port 5173`) interacting with our service wrapper (`port 5000`).
