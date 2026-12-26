# ☕ BrewHaven Cafe – Full-Stack Auth & Responsive Web App

A modern, responsive web application for **BrewHaven Cafe** built with **React + Vite**, **React Router DOM**, and **Firebase Authentication**.

## 🌐 Live Links
- **Live Website (Vercel):**  ((https://brewhaven-cafe-zeta.vercel.app/)
- **GitHub Repository:**   [https://github.com/Sulochnabudia/Brewhaven-cafe](https://github.com/Sulochnabudia/Brewhaven-cafe)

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




---

## 🆕 New Website Features

### 1. Searchable & Filterable Menu (`/menu`)
- Added a dedicated `/menu` page with 12+ cafe items across **Coffee**, **Snacks**, and **Desserts**.
- Built case-insensitive real-time search combined with category filter chips, live item count, and an empty state with a **Clear filters** reset button.

### 2. Site-Wide Dark Mode
- Implemented `ThemeContext` using CSS custom properties (`:root` and `[data-theme="dark"]`), `localStorage` persistence, and `prefers-color-scheme` system detection.
- Added an inline script in `index.html` to eliminate any white flash on reload and an accessible Sun/Moon toggle button in both desktop and mobile navbars.

### 3. Scroll Reveal Animations & Back-to-Top Button
- Created a reusable `<Reveal>` wrapper using the browser's `IntersectionObserver` API with `prefers-reduced-motion` accessibility support.
- Added a floating Back-to-Top button that fades in after scrolling 400px and scrolls smoothly to the top.

## 📸 Screenshots
<img width="1366" height="768" alt="Screenshot (831)" src="https://github.com/user-attachments/assets/f36daddb-014b-47ca-8b25-64e0dfbf3634" />



<img width="1366" height="768" alt="Screenshot (832)" src="https://github.com/user-attachments/assets/7c545c69-5e03-4045-9297-c221e1565cc3" />



<img width="1366" height="768" alt="Screenshot (833)" src="https://github.com/user-attachments/assets/ec15254a-8069-4af9-8922-983564919758" />



<img width="1366" height="768" alt="Screenshot (834)" src="https://github.com/user-attachments/assets/7769ad24-df3b-4440-9419-6320b20ba53a" />



<img width="1366" height="768" alt="Screenshot (835)" src="https://github.com/user-attachments/assets/9e494454-9232-4979-9fe2-5e367098f0db" />



<img width="1366" height="768" alt="Screenshot (836)" src="https://github.com/user-attachments/assets/1d517a79-1b9c-4d76-b9b8-d95e0505bdb7" />



<img width="1366" height="768" alt="Screenshot (837)" src="https://github.com/user-attachments/assets/fa0bd871-8663-4002-9ee2-a53e724bafa9" />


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
