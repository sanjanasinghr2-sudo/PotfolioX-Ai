# 🚀 PortfoliX AI — 3D Portfolio Builder Guide

Welcome to **PortfoliX AI**, a production-ready MERN SaaS application that automatically parses resumes and generates interactive, state-of-the-art **3D WebGL Portfolio Websites** using React, Three.js, Node.js, and Express.

---

## 🛠️ How to Start the Project

### Method 1: Start Everything with a Single Command (Recommended)

From the root directory (`e:\san`), run:

```bash
npm run dev
```

This concurrently launches both the backend server (`http://localhost:5000`) and the Vite client frontend (`http://localhost:5173` or `5174`).

---

### Method 2: Start Server & Client Separately

#### 1. Start Backend Server
Open a terminal in `e:\san`:
```bash
cd server
npm run dev
```
*Backend will run on `http://localhost:5000/api/v1`.*

#### 2. Start Frontend Client
Open a second terminal in `e:\san`:
```bash
cd client
npm run dev
```
*Frontend will launch on `http://localhost:5173` or `http://localhost:5174`.*

---

## 🌟 How to Use the 3D Portfolio Builder

1. **Open the Builder Route**:
   Navigate to `http://localhost:5174/builder` in your browser.

2. **Upload or Paste Resume**:
   - **Upload File**: Drag & drop or browse a PDF, DOCX, or TXT resume file.
   - **Paste Text**: Switch to the *Paste Text* tab and paste any candidate resume content.
   - **Quick Demo**: Click the **Quick Demo (1-Click Sample)** button for instant 1-click test generation.

3. **Dynamic Resume Parsing**:
   Our AI and NLP parser automatically extracts the candidate's actual details:
   - **Candidate Name & Professional Role/Title**
   - **Contact Links** (Email, GitHub, LinkedIn, Phone)
   - **Technical Skills** (rendered into glowing 3D orbital spheres)
   - **Work History Timeline** (roles, companies, durations, achievements)
   - **Featured Projects** (descriptions, tech badges, live demo links)

4. **Interactive 3D Builder Toolbar**:
   - **View Mode Switcher**: Toggle between `🎮 3D Web View` (interactive WebGL 3D scene) and `📱 2D Canvas Editor`.
   - **3D Theme Selector**: Instantly change themes (*Cyberpunk Neon*, *Space Galaxy*, *Glassmorphism*, *Luxury Gold*, *Minimalist*).
   - **Upload New Resume**: Upload a different resume or update candidate details anytime.

---

## 🔑 How to Get a Free `GEMINI_API_KEY`

Google Gemini provides a **100% Free API Tier** (15 requests/minute, no credit card required):

1. Go to **Google AI Studio**: [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with any free Google / Gmail account.
3. Click **"Create API Key"**.
4. Select or create a project name, then copy your API Key (starts with `AIzaSy...`).
5. Open `server/.env` and paste:
   ```env
   GEMINI_API_KEY=AIzaSy...your_actual_key_here...
   ```
6. Save `server/.env`. Nodemon will automatically restart and activate AI resume parsing!

---

## ⚙️ Environment Variables Setup

### Server (`server/.env`):
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/portfolix
GEMINI_API_KEY=your_gemini_api_key
JWT_ACCESS_SECRET=your_jwt_access_secret_key
JWT_REFRESH_SECRET=your_jwt_refresh_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

### Client (`client/.env`):
```env
VITE_API_URL=http://localhost:5000/api/v1
```
