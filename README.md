# RestMetrics – Sleep Tracker 🛌

**RestMetrics** is a modern full-stack sleep tracking application built with Next.js, Supabase, and Tailwind CSS. Users can log, analyze, and visualize their sleep patterns over time. The project includes authentication, realtime updates, interactive charts, and a responsive dashboard.

🌐 **Live Demo:** https://sleep-tracker-mauve.vercel.app  
📦 **Source Code:** https://github.com/Richwell111/Sleep-Tracker

---

## 🚀 Features

### 🔐 Authentication
- Login / Sign up using email & password
- Google OAuth using Supabase
- Protected dashboard with session-based redirects

### 🛏️ Sleep Tracking
- Add sleep records (date, duration, quality)
- Delete sleep records only if owned by the user

### 📊 Analytics
- Average sleep duration
- Best sleep record
- Total number of records
- Interactive bar chart (sleep duration trend)

### 💬 UI & UX
- Responsive dashboard layout
- Dark theme
- Toast notifications using Sonner
- Realtime updates with Supabase Realtime

---

## 🧠 Tech Stack

**Frontend**
- Next.js (App Router)
- React & TypeScript
- Tailwind CSS
- Chart.js via react-chartjs-2
- Lucide icons
- Sonner notifications

**Backend**
- Supabase
  - PostgreSQL
  - Authentication
  - Realtime subscriptions
  - Row Level Security (RLS)

**Deployment**
- Vercel

---



---

## 📦 Getting Started (Local Setup)

1. **Clone the repo**
   ```bash
   git clone https://github.com/Richwell111/Sleep-Tracker.git
   cd Sleep-Tracker
   npm install
