# NOVA AI — Role-Based Interactive Virtual Avatar Platform

> **NOVA AI** is a role-based interactive virtual assistant platform that deploys AI personas for HR and Customer Support. Users can have natural voice and text conversations with animated avatars — **ARIA** (Senior HR Assistant) and **SNOW** (Customer Support Assistant) — each trained on a distinct knowledge domain with multilingual support.

---

## ? Features

### ?? AI Assistants
- **ARIA** — Senior HR Assistant persona for HR policies, recruitment, leave management, payroll queries, employee guidelines, and onboarding.
- **SNOW** — Customer Support Assistant persona for order assistance, complaint resolution, product information, returns & refunds, and general support.

### ??? Voice Interaction
- **Speech Recognition** — Real-time voice-to-text using the browser's Web Speech API with support for interim results and graceful fallback on unsupported browsers.
- **Text-to-Speech** — Browser SpeechSynthesis API with intelligent female voice preference, language-aware voice scoring, and English fallback.
- Switch between typing and speaking mid-conversation.

### ?? Multilingual Support
Supports **5 languages**: English, Hindi, Japanese, Korean, Spanish.

### ?? Digital Avatar Engine
- Animated avatar rendering with state machine (idle ? thinking ? speaking ? listening).
- Lip-sync driven by TTS boundary events.
- Expression-aware avatar stages that react to conversation state.
- Boot/initialization sequence animation on load.

### ?? Dashboard & Analytics
- Live system status panel (AI Engine, Voice Engine, Avatar Engine, Language Model).
- Quick-action launcher for all assistants and settings.
- Insight panels for voice capabilities, supported languages, and technology stack.

### ?? Authentication
- Mock-based client-side auth (localStorage) for fast prototyping.
- Full backend JWT authentication with `bcryptjs` password hashing and MongoDB persistence.
- 7-day token expiry; protected routes with `ProtectedRoute` guard.

### ?? Design System
- Dark-mode glassmorphism UI with a purple/cyan accent palette (`nova-purple`, `nova-cyan`).
- Smooth page transitions with Framer Motion.
- Ambient 3D background via Three.js/React Three Fiber.
- Responsive layout with sidebar (desktop) and bottom tab bar (mobile).

---

## ??? Tech Stack

### Frontend

| Technology | Role |
|---|---|
| **React 18** | Component architecture & UI |
| **Vite 5** | Build tool & dev server (instant HMR) |
| **React Router DOM v6** | Client-side routing |
| **Framer Motion** | Physics-based animations & page transitions |
| **Three.js / React Three Fiber** | 3D ambient background rendering |
| **@react-three/drei** | Three.js helper utilities |
| **@react-three/postprocessing** | Post-processing visual effects |
| **Tailwind CSS 3** | Utility-first design system |
| **Lucide React** | Icon set |
| **Web Speech API** | Speech recognition & text-to-speech |

### Backend

| Technology | Role |
|---|---|
| **Node.js** | Server runtime |
| **Express 4** | REST API framework |
| **MongoDB / Mongoose** | Database & ODM |
| **bcryptjs** | Password hashing |
| **jsonwebtoken** | JWT-based authentication |
| **dotenv** | Environment variable management |
| **CORS** | Cross-Origin Resource Sharing |
| **nodemon** | Development auto-restart |

### Fonts
- **Space Grotesk** (headings)
- **Inter** (body text)
- **JetBrains Mono** (code/mono elements)

---

## ?? Folder Structure

```
nova-ai/
+-- index.html                     # HTML entry point
+-- vite.config.js                 # Vite configuration
+-- tailwind.config.js             # Tailwind design tokens
+-- postcss.config.js              # PostCSS config
+-- .env.example                   # Frontend env template
+-- .eslintrc.cjs                  # ESLint rules
+-- package.json                   # Frontend dependencies
¦
+-- src/
¦   +-- main.jsx                   # React app bootstrap
¦   +-- App.jsx                    # Route definitions
¦   +-- index.css                  # Global styles
¦   ¦
¦   +-- pages/
¦   ¦   +-- LandingPage.jsx        # Public marketing/landing page
¦   ¦   +-- LoginPage.jsx          # Login & registration page
¦   ¦   +-- DashboardPage.jsx      # Main control center dashboard
¦   ¦   +-- RoleSelectionPage.jsx  # Choose between ARIA and SNOW
¦   ¦   +-- HRAssistantPage.jsx    # ARIA HR assistant chat interface
¦   ¦   +-- CustomerSupportPage.jsx# SNOW customer support chat interface
¦   ¦   +-- SettingsPage.jsx       # Voice & language settings
¦   ¦   +-- NotFoundPage.jsx       # 404 page
¦   ¦
¦   +-- components/
¦   ¦   +-- avatar/
¦   ¦   ¦   +-- AvatarEngine.jsx       # Core avatar state + lip-sync logic
¦   ¦   ¦   +-- AvatarRenderer.jsx     # Renders the avatar output
¦   ¦   ¦   +-- AvatarBootSequence.jsx # Boot/init animation sequence
¦   ¦   ¦   +-- skins/                 # Avatar skin assets
¦   ¦   ¦
¦   ¦   +-- chat/
¦   ¦   ¦   +-- ChatWindow.jsx         # Main chat container
¦   ¦   ¦   +-- ChatInput.jsx          # Text/voice input bar
¦   ¦   ¦   +-- AvatarStage.jsx        # Avatar display within chat
¦   ¦   ¦   +-- MessageBubble.jsx      # Individual message bubble
¦   ¦   ¦   +-- TypingIndicator.jsx    # Animated typing indicator
¦   ¦   ¦   +-- LanguageSelector.jsx   # Language picker dropdown
¦   ¦   ¦
¦   ¦   +-- dashboard/
¦   ¦   ¦   +-- DashboardHeader.jsx    # Dashboard page header
¦   ¦   ¦   +-- StatsCard.jsx          # Stat metric card
¦   ¦   ¦   +-- QuickActions.jsx       # Quick-launch action grid
¦   ¦   ¦   +-- AssistantStatus.jsx    # Assistant status indicators
¦   ¦   ¦   +-- ActivityFeed.jsx       # Recent activity list
¦   ¦   ¦   +-- AnalyticsPanel.jsx     # Analytics & charts panel
¦   ¦   ¦   +-- WeeklyChart.jsx        # Weekly usage chart
¦   ¦   ¦
¦   ¦   +-- landing/
¦   ¦   ¦   +-- Hero.jsx               # Hero section
¦   ¦   ¦   +-- Features.jsx           # Features grid
¦   ¦   ¦   +-- HowItWorks.jsx         # Step-by-step section
¦   ¦   ¦   +-- TechStack.jsx          # Tech stack display
¦   ¦   ¦   +-- CTA.jsx                # Call-to-action section
¦   ¦   ¦   +-- HRAvatarWidget.jsx     # Interactive HR avatar widget
¦   ¦   ¦
¦   ¦   +-- layout/
¦   ¦   ¦   +-- AppSidebar.jsx         # Desktop sidebar navigation
¦   ¦   ¦   +-- Navbar.jsx             # Top navigation bar
¦   ¦   ¦   +-- Footer.jsx             # Page footer
¦   ¦   ¦   +-- MobileTabBar.jsx       # Mobile bottom navigation
¦   ¦   ¦   +-- ProtectedRoute.jsx     # Auth guard component
¦   ¦   ¦
¦   ¦   +-- effects/
¦   ¦   ¦   +-- AmbientBackground.jsx  # 3D Three.js ambient background
¦   ¦   ¦   +-- ParticleField.jsx      # Particle animation effect
¦   ¦   ¦   +-- DashboardParticles.jsx # Dashboard-specific particles
¦   ¦   ¦   +-- PageTransition.jsx     # Framer Motion page transition
¦   ¦   ¦
¦   ¦   +-- ui/
¦   ¦       +-- Button.jsx             # Reusable button component
¦   ¦       +-- Badge.jsx              # Badge/tag component
¦   ¦       +-- GlassCard.jsx          # Glassmorphism card
¦   ¦       +-- GradientText.jsx       # Gradient text utility
¦   ¦       +-- Loader.jsx             # Loading spinner
¦   ¦       +-- SectionHeading.jsx     # Styled section heading
¦   ¦
¦   +-- hooks/
¦   ¦   +-- useSpeechRecognition.js    # Web Speech API (STT) hook
¦   ¦   +-- useSpeechSynthesis.js      # SpeechSynthesis API (TTS) hook
¦   ¦   +-- useAvatarStateMachine.js   # Avatar state management
¦   ¦   +-- useTypewriter.js           # Typewriter text animation
¦   ¦   +-- useMousePosition.js        # Mouse position tracker
¦   ¦   +-- useReducedMotion.js        # Prefers-reduced-motion hook
¦   ¦   +-- chat/                      # Chat-specific hooks
¦   ¦
¦   +-- context/
¦   ¦   +-- AuthContext.jsx            # Auth state & actions context
¦   ¦
¦   +-- services/
¦   ¦   +-- api.js                     # API service layer
¦   ¦
¦   +-- utils/
¦   ¦   +-- constants.js               # App-wide constants (features, roles, languages)
¦   ¦   +-- mockAssistant.js           # Mock AI response engine
¦   ¦   +-- emotionEngine.js           # Emotion/sentiment detection utility
¦   ¦   +-- languageDetect.js          # Language detection utility
¦   ¦   +-- cn.js                      # Tailwind class merge utility
¦   ¦
¦   +-- data/
¦   ¦   +-- avatarPersonas.js          # Avatar persona definitions (ARIA, SNOW)
¦   ¦
¦   +-- assets/
¦       +-- avatars/                   # Avatar PNG image assets
¦
+-- backend/
    +-- package.json                   # Backend dependencies
    +-- .env.example                   # Backend env template
    ¦
    +-- src/
        +-- server.js                  # Express server entry point (port 5000)
        ¦
        +-- config/
        ¦   +-- db.js                  # MongoDB connection
        ¦   +-- fallbackStore.js       # In-memory fallback store
        ¦
        +-- models/
        ¦   +-- User.js                # User schema (name, email, password)
        ¦   +-- Chat.js                # Chat schema (userId, role, message, sender)
        ¦
        +-- controllers/
        ¦   +-- authController.js      # register, login, getProfile
        ¦   +-- chatController.js      # createChat, getChatHistory
        ¦
        +-- routes/
        ¦   +-- authRoutes.js          # POST /api/register, /api/login, GET /api/profile
        ¦   +-- chatRoutes.js          # POST /api/chat, GET /api/chat-history/:userId
        ¦
        +-- middleware/
            +-- auth.js                # JWT verification middleware
```

---

## ?? Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- **MongoDB Atlas** account (or a local MongoDB instance) for the backend

---

## ?? Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd nova-ai
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Configure Frontend Environment

```bash
cp .env.example .env
```

Edit `.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### 4. Install Backend Dependencies

```bash
cd backend
npm install
```

### 5. Configure Backend Environment

```bash
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_secret_key
JWT_EXPIRES_IN=7d
```

> **Note:** If `MONGO_URI` is unavailable or the connection fails, the backend automatically falls back to an in-memory store (`fallbackStore`) so the app still functions.

---

## ?? Running the Project

### Start the Backend

```bash
# From the backend/ directory
cd backend
npm run dev       # Development (with nodemon auto-restart)
# or
npm start         # Production
```

The backend server starts on `http://localhost:5000`.

Verify it is running:

```
GET http://localhost:5000/health
? { "message": "NOVA AI backend is running" }
```

### Start the Frontend

```bash
# From the project root (nova-ai/)
npm run dev
```

The Vite dev server starts on `http://localhost:5173` (or the next available port).

---

## ?? Usage

### 1. Landing Page (`/`)
The public landing page showcases NOVA AI's features, how it works, and the available personas. Click **Get Started** to proceed to login.

### 2. Login / Register (`/login`)
- **Register** with your name, email, and password.
- **Login** with existing credentials.
- Authentication is handled via JWT; sessions persist in `localStorage`.

### 3. Dashboard (`/dashboard`) — Protected
- Overview of all system statuses (AI Engine, Voice Engine, Avatar Engine, Language Model).
- Feature cards for AI Assistants, Voice Interaction, Multilingual Support, and Digital Avatar.
- Quick-launch buttons for both assistants and settings.

### 4. Role Selection (`/roles`) — Protected
Choose between the two available AI personas:

| Persona | Role | Domain |
|---|---|---|
| **ARIA** | HR Assistant | HR Policies, Recruitment, Leave, Payroll, Employee Guidelines |
| **SNOW** | Customer Support | Orders, Complaints, Product Info, Returns & Refunds |

### 5. HR Assistant (`/assistant/hr`) — Protected
Chat with **ARIA** via text or voice. Select your preferred language from the language selector (English, Hindi, Japanese, Korean, Spanish).

### 6. Customer Support (`/assistant/support`) — Protected
Chat with **SNOW** via text or voice. Language selector available.

### 7. Settings (`/settings`) — Protected
Configure voice and language preferences.

---

## ?? API Endpoints

All endpoints are prefixed with `/api`.

### Authentication

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/register` | None | Register a new user |
| `POST` | `/api/login` | None | Login and receive JWT |
| `GET` | `/api/profile` | JWT | Get authenticated user profile |

**Register/Login Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "your_password"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "<jwt_token>",
  "user": { "id": "...", "name": "Jane Doe", "email": "jane@example.com" }
}
```

### Chat

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/chat` | JWT | Save a chat message |
| `GET` | `/api/chat-history/:userId` | JWT | Retrieve chat history for a user |

**Save Chat Request Body:**
```json
{
  "role": "HR",
  "message": "What is the leave policy?",
  "sender": "user"
}
```

---

## ?? Available Scripts

### Frontend (`nova-ai/`)

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

### Backend (`nova-ai/backend/`)

| Command | Description |
|---|---|
| `npm run dev` | Start backend with nodemon (auto-restart) |
| `npm start` | Start backend in production mode |

---

## ??? Database Schema

### User
```
name      String  required
email     String  required, unique, lowercase
password  String  required (bcrypt hashed)
createdAt Date    auto
updatedAt Date    auto
```

### Chat
```
userId    ObjectId  ref: User, required
role      String    enum: ['HR', 'Customer Support', 'General']
message   String    required
sender    String    enum: ['user', 'assistant'], required
timestamp Date      default: Date.now
createdAt Date      auto
updatedAt Date      auto
```

---

## ?? Multilingual Voice Support

The speech synthesis engine scores available browser voices and prefers **female voices** for the selected language. Supported language codes:

| Language | Code |
|---|---|
| English | `en-US` |
| Hindi | `hi-IN` |
| Japanese | `ja-JP` |
| Korean | `ko-KR` |
| Spanish | `es-ES` |

If a matching voice for the selected language is not installed on the user's OS, the engine gracefully falls back to the best available English voice.

---

## ?? Security Notes

- **Never commit** your real `MONGO_URI` or `JWT_SECRET` to version control.
- The `.env.example` files are templates only — replace all placeholder values.
- JWT tokens expire in 7 days by default (`JWT_EXPIRES_IN=7d`).
- Passwords are hashed with `bcryptjs` (salt rounds: 10) before storage.
