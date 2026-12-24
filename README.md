# ☕ BrewHaven Cafe – Full-Stack Auth & Responsive Web App

A modern, responsive web application for **BrewHaven Cafe** built with **React + Vite**, **React Router DOM**, and **Firebase Authentication**.

## 🌐 Live Links
- **Live Website (Vercel):** [https://vercel.app]((https://brewhaven-cafe-zeta.vercel.app/)
- **GitHub Repository:** [https://github.com/Sulochnabudia/Brewhaven-cafe](https://github.com/Sulochnabudia/Brewhaven-cafe)

---

## ✨ Key Features
- **Firebase Authentication:**
  - Email & Password Sign Up with automatic user profile display name setup.
  - Email & Password Login with user-friendly error handling.
  - One-click **Google Sign-In** popup integration.
  - Password Reset flow via email (`/forgot-password`).
- **Protected Routing (`react-router-dom`):**
  - `/dashboard` is secured with a `ProtectedRoute` wrapper that redirects unauthenticated users to `/login` and returns them after login.
  - Authenticated users visiting `/login` or `/signup` are automatically redirected to `/dashboard`.
- **Dynamic Navbar & Smart Forms:**
  - Navbar updates dynamically based on auth state (displays user avatar initial, display name, Dashboard link, and Logout button when signed in).
  - Smooth hash-link scrolling across routes (`/#features`, `/#about`, `/#testimonials`, `/#contact`).
  - Contact / Table Booking form automatically pre-fills the logged-in user's name and email.

---

## 🛠 Tech Stack
- **Frontend:** React (Vite), React Router DOM
- **Authentication:** Firebase Authentication (Email/Password & Google Provider)
- **Icons & Styling:** Lucide React, Custom CSS3 (CSS Variables, Flexbox, CSS Grid)
- **Deployment:** Vercel (SPA routing handled via `vercel.json`)

---

## 📁 Project Structure
```text
brewhaven-cafe/
├── .env.example          # Environment variable template
├── vercel.json           # SPA rewrite rules for Vercel
├── src/
│   ├── firebase.js       # Firebase app & auth initialization
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Contact.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Hero.jsx
│   │   ├── Features.jsx
│   │   ├── About.jsx
│   │   ├── Testimonials.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   └── ForgotPassword.jsx
│   ├── App.jsx
│   └── index.css
```

---

## 🚀 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Sulochnabudia/Brewhaven-cafe.git
   cd brewhaven-cafe
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   - Create a `.env` file in the root directory using `.env.example` as a template:
     ```bash
     cp .env.example .env
     ```
   - Add your Firebase configuration keys (`VITE_FIREBASE_API_KEY`, etc.) inside `.env`.

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   - Open your browser and visit: **`http://localhost:5173/`**
