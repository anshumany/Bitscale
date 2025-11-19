# 🚀 Bitscale Dashboard UI – Assignment  
A fully responsive, polished, production-ready dashboard UI built with **Next.js 16**, **TailwindCSS v4**, and deployed on **Netlify**.

This project replicates the Figma reference provided in the assignment and introduces additional UX/UI improvements such as dark mode support, animated modals, collapsible sidebar, skeleton loaders, and motion polish.

---

## ✨ Features

### 🎨 UI/UX Enhancements
- Responsive, modern dashboard layout  
- Clean typography + polished spacing  
- Smooth shadows, transitions, and micro-interactions  
- Sticky topbar with glassmorphism effect  
- Full light/dark theme using CSS variables  
- Consistent design tokens for spacing, radius, shadows  

### 🧭 Navigation & Layout
- Collapsible animated sidebar  
- Active/hover states  
- Persistent sidebar state stored in localStorage  
- Sticky top navigation bar  

### 📁 Dashboard Grid
- Table layout with real SaaS feel  
- Hover highlighting  
- Clickable action menu placeholder  
- **Skeleton loading animation** for realistic UX  
- Configurable row data  

### 🔍 Advanced Search Modal
- Multi-field filter panel  
- Glassy animated modal (scale + fade-in)  
- Sticky header inside modal  
- CTA buttons ("Preview Results", "Save Search")  
- Responsive layout with scroll handling  

### 🌗 Theme Management
- One-click dark/light mode toggle  
- Dark mode with improved contrast  
- Theme stored in localStorage  
- Compatible with SSR hydration  

### 👤 Avatar Support
- Auto-loaded avatar using Dicebear API  
- No broken image issues  
- Crisp SVG avatar that works in both themes  

### 📦 Technologies Used
- **Next.js 16 (App Router + Turbopack)**  
- **React 18**  
- **Tailwind CSS v4**  
- **Heroicons**  
- **TypeScript**  
- Netlify + Next.js plugin  

---

## 🛠️ Getting Started (Local Development)

### 1️⃣ Clone the repository
```bash
git clone https://github.com/anshumany/bitscale-dashboard.git
cd bitscale-dashboard

Install Dependencies and run development server
npm install
npm run dev
The app will be available at: http://localhost.com

## 🌐 Deployment (Netlify)

This project uses a netlify.toml configuration file with the official Next.js Netlify plugin.

Deploy Steps:

Push the repo to GitHub

Open https://app.netlify.com

Click "Add new site" → "Import from GitHub"

Select the repo

Confirm build settings:

Build command: npm run build
Publish directory: .next


Netlify will automatically build & deploy the project.

Project Structure:

src/
 ├── app/
 │   ├── globals.css        # Tailwind v4 + design tokens + animations
 │   ├── layout.tsx         # Root layout with hydration fixes
 │   ├── page.tsx           # Homepage (Dashboard)
 │
 ├── components/
 │   ├── Sidebar.tsx        # Animated collapsible sidebar
 │   ├── Topbar.tsx         # Sticky top navigation + dark mode
 │   ├── DashboardGrid.tsx  # Data table + skeleton loader
 │   ├── FindPeopleModal.tsx# Search modal with glass effect
 │
 └── public/
     ├── avatar.svg         # Optional local avatar
     ├── empty-preview.svg  # Modal illustration

## 💡 Improvements Added Beyond Figma

Dark mode (full theme system)

Collapsible sidebar with animation

Skeleton loading states

Glassy modal with smooth scale fade

Animated search input

Rounded elevation cards

Layered shadows for more depth

Motion polish across entire UI

Better spacing, layout, typography, alignment
