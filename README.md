# PortfoliX AI 🚀

> **The Ultimate Production-Ready AI Portfolio Platform.**
> Transform your resume into a breathtaking, interactive 3D WebGL experience powered by Google Gemini, complete with a conversational AI agent (RAG pipeline), automated SEO, dynamic real-time notifications, and deep analytics.

![PortfoliX AI Banner](https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=2000&h=600)

---

## 📖 Table of Contents
1. [Core Features](#-core-features)
2. [Tech Stack](#-tech-stack)
3. [Production Readiness & Optimizations](#-production-readiness--optimizations)
4. [Installation Guide](#-installation-guide)
5. [Developer Guide](#-developer-guide)
6. [API Documentation](#-api-documentation)
7. [License](#-license)

---

## ✨ Core Features

### 1. Intelligent Resume Parsing & Layout Generation
- Upload PDF or DOCX resumes.
- **Google Gemini 2.5 Flash** instantly extracts skills, experience, projects, and education.
- Automatically generates optimized UI layouts and copy suggestions.

### 2. Premium 3D WebGL Showcases
- Built with **React Three Fiber** and **Drei**.
- Interactive floating laptops, rotating Earths, interactive skill orbs, and particle galaxy backgrounds.
- 60 FPS GPU-accelerated scrolling animations linked to user scroll positions.

### 3. Smart RAG Chatbot (Retrieval-Augmented Generation)
- Native AI Chatbot embedded in published portfolios.
- Uses **Cosine Similarity Semantic Search** connected to a custom Vector Database mapped to your resume content.
- Answers recruiter questions accurately and provides clickable source citations directly pointing to sections of your resume.

### 4. Admin Dashboard & SaaS Subscriptions
- Comprehensive internal Admin Panel tracking active users, MRR, AI Token Usage, and system health.
- Tiered subscriptions (Free, Pro, Enterprise) securely gated by Usage Limits.
- Simulated endpoints for **Stripe** and **Razorpay** checkout/webhook processing.

### 5. Automated SEO & Discovery Engine
- Dynamically generated `sitemap.xml` and `robots.txt` based on published portfolios.
- Automated `<title>`, `<meta>`, Open Graph (OG) tags, and **JSON-LD Schema.org** graph data.
- Built-in live SEO scoring engine in the Builder interface.

### 6. Real-Time Notification Center
- **Socket.io** integration for lightning-fast WebSocket delivery targeting specific user rooms.
- High-performance frontend UI utilizing `sonner` Toasts and a dropdown Notification Center.
- Mocked infrastructure for triggering transactional emails and native Web Push Notifications.

### 7. Immersive Audio Experience
- Optional background music with glassmorphic Floating Music Player (Spotify-esque UI).
- Highly-optimized native **Web Audio API** sound effects (clicks, hovers, chimes) consuming zero network bandwidth.
- Persistent user audio preferences stored via `localStorage`.

---

## 🛠 Tech Stack

| Layer       | Technology                              |
| ----------- | --------------------------------------- |
| **Frontend**| React 18, Vite, TypeScript, TailwindCSS v4, Framer Motion, Zustand |
| **3D Engine**| Three.js, React Three Fiber, React Three Drei |
| **Backend** | Node.js, Express.js, TypeScript, Socket.io |
| **Database**| MongoDB Atlas, Mongoose (Document & Vector models) |
| **AI / LLM**| Google Gen AI SDK (`gemini-2.5-flash`), `text-embedding-004` |
| **Auth**    | JWT, Google OAuth2, bcrypt |
| **Cloud**   | Cloudinary (Image Processing & Compression) |

---

## 🔒 Production Readiness & Optimizations

PortfoliX AI has undergone stringent optimizations to ensure it is fully production-ready:

*   **Lazy Loading & Code Splitting**: All React Router endpoints utilize `React.lazy()` and `<Suspense>`, aggressively chunking WebGL bundles away from the main login bundle to decrease Time-to-Interactive (TTI).
*   **60 FPS Animations**: UI interactions (Framer Motion) utilize hardware-accelerated CSS properties (`transform: translate3d`, `opacity`), completely bypassing the main JS execution thread.
*   **Caching & CDNs**: Heavy SEO endpoints feature standard `Cache-Control: public, max-age=86400` headers. Frontend data queries are memoized using `@tanstack/react-query`.
*   **Error Handling & Logging**: Backend implements robust `catchAsync` wrappers connected to a global `AppError` class. Critical events are tracked using a unified `Winston` logger.
*   **Web Vitals Monitoring**: Standard Google Core Web Vitals (LCP, CLS, INP) are tracked dynamically via the `web-vitals` library in `main.tsx`.
*   **Security**: Implementations of `helmet` (Security Headers), `express-rate-limit` (DDoS protection), and deep Mongo query sanitization.

---

## 🚀 Installation Guide

### Prerequisites
- Node.js >= 18
- MongoDB instance (Local or Atlas)
- Google Gemini API Key
- Cloudinary API Keys (for image uploads)

### Step-by-Step Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/your-org/portfolix-ai.git
   cd portfolix-ai
   ```

2. **Install Dependencies**
   ```bash
   # Root
   npm install
   
   # Frontend & Backend
   cd client && npm install
   cd ../server && npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the `server` directory:
   ```env
   # server/.env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/portfolix
   JWT_SECRET=your_super_secret_jwt_key
   CLIENT_URL=http://localhost:5173
   
   # AI Services
   GEMINI_API_KEY=your_google_gemini_api_key
   
   # Cloud Storage
   CLOUDINARY_URL=cloudinary://API_KEY:API_SECRET@CLOUD_NAME
   ```

   Create a `.env` file in the `client` directory:
   ```env
   # client/.env
   VITE_API_URL=http://localhost:5000/api/v1
   ```

4. **Boot the Platform**
   ```bash
   # From the root directory (using concurrently)
   npm run dev
   ```
   The client will start on `http://localhost:5173` and the server on `http://localhost:5000`.

---

## 👨‍💻 Developer Guide

### State Management
*   **Zustand**: Used exclusively for synchronous UI state (e.g., `usePortfolioStore` for the visual canvas builder, `useAudioStore` for local music preferences).
*   **React Query**: Used for all asynchronous server interactions (e.g., fetching portfolios, analytics).

### Adding a New Portfolio Section
1. Define the section in `client/src/features/portfolio/constants/sections.ts`.
2. Add the physical React Component renderer inside `BuilderPreview.tsx`.
3. The backend schema `IPortfolioSection` accepts `Schema.Types.Mixed` for the `content` property, allowing infinite frontend flexibility without requiring database migrations.

### Extending the Chatbot RAG Pipeline
*   The embedding engine lives in `server/src/application/services/rag.service.ts`.
*   To add more context (e.g., scraping a user's GitHub), simply chunk the text using the existing utility and push it to the `DocumentChunk` MongoDB collection referencing the specific `portfolioId`. The Chatbot Controller will automatically find and use it during cosine similarity searches.

---

## 📡 API Documentation

Base URL: `/api/v1`

### 1. Authentication (`/auth`)
*   `POST /auth/register` - Create a new user.
*   `POST /auth/login` - Authenticate and receive JWT.
*   `GET /auth/me` - Fetch authenticated user profile.

### 2. Portfolios (`/portfolio`)
*   `GET /portfolio/me` - Get the current user's drafted portfolio.
*   `PUT /portfolio/me` - Auto-save builder canvas.
*   `GET /portfolio/:slug/seo` - **[PUBLIC]** Get Meta tags, Open Graph data, JSON-LD Schema.
*   `GET /portfolio/:slug/sitemap.xml` - **[PUBLIC]** Generate XML sitemap.

### 3. AI Capabilities (`/generate`)
*   `POST /generate/resume` - Upload PDF/DOCX for Gemini parsing and RAG extraction.
*   `POST /generate/design-recommendations` - Let Gemini analyze a resume and generate CSS theme properties.

### 4. RAG Chatbot (`/chatbot`)
*   `POST /chatbot/:portfolioId/ask` - **[PUBLIC]** Ask a question about the portfolio owner. Uses Semantic Search over `DocumentChunk` vectors and returns Gemini inferences alongside cited sources.

### 5. SaaS Subscriptions (`/payments`)
*   `POST /payments/checkout` - Create Stripe/Razorpay session.
*   `POST /payments/webhook/simulate` - Simulate successful payment fulfillment.
*   `GET /payments/invoices` - Fetch billing history.

---

*Built with ❤️ for the future of professional networking.*
