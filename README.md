# 🔧 WorkshopNear — Nearest Workshop Finder Platform

> Like Swiggy/Zomato, but for auto repair shops. Discover nearby workshops, book instantly, track your vehicle in real-time, and manage your workshop business.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 👤 Customer Side
- **📍 Nearest Workshop Finder** — GPS-based discovery with interactive dark-themed map
- **⭐ Ratings & Reviews** — Star ratings with detailed written reviews
- **🔍 Smart Search & Filters** — Filter by service, rating, distance, open status
- **📅 Instant Booking** — Select service, date/time, confirm in seconds
- **🛣️ Live Vehicle Tracking** — Swiggy-style progress tracker with map
- **🔔 Smart Notifications** — Night hold, delay, ready alerts
- **👤 Profile & Vehicle Management** — Store vehicle details, booking history

### 🔧 Workshop Side
- **📊 Dashboard** — Today's jobs, earnings, performance metrics
- **📋 Job Management** — Accept/reject/start/complete/delay jobs
- **📣 Custom Notifications** — Send alerts directly to customers
- **🌙 Night/Delay Alerts** — Mark vehicles as night hold or delayed
- **⚙️ Workshop Settings** — Manage profile, services, working hours

## 🚀 Quick Start

```bash
# Clone the repo
git clone https://github.com/adilnabhan/whereismyvehicle.git
cd whereismyvehicle

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 🗺️ Routes

| Route | Description |
|---|---|
| `/` | Home — Map + workshop discovery |
| `/workshops/[id]` | Workshop detail — services, reviews, map |
| `/book/[workshopId]` | Book a service |
| `/bookings` | My bookings list |
| `/tracking/[bookingId]` | Live vehicle tracking |
| `/notifications` | Notification center |
| `/profile` | User profile |
| `/workshop/login` | Workshop portal login |
| `/workshop/register` | Workshop registration |
| `/workshop/dashboard` | Workshop management dashboard |

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Maps | Leaflet + OpenStreetMap (Dark theme) |
| Icons | Lucide React |
| Database | Supabase (Postgres) — optional |
| Auth | Supabase Auth — optional |

## 📁 Project Structure

```
workshopnear/
├── app/
│   ├── page.tsx                    # Home page
│   ├── layout.tsx                  # Root layout
│   ├── globals.css                 # Design system
│   ├── workshops/[id]/page.tsx     # Workshop detail
│   ├── book/[workshopId]/page.tsx  # Booking flow
│   ├── bookings/page.tsx           # My bookings
│   ├── tracking/[bookingId]/page.tsx # Vehicle tracking
│   ├── notifications/page.tsx      # Notifications
│   ├── profile/page.tsx            # User profile
│   └── workshop/
│       ├── login/page.tsx          # Workshop login
│       ├── register/page.tsx       # Workshop registration
│       └── dashboard/page.tsx      # Workshop dashboard
├── components/
│   ├── Navbar.tsx                  # Navigation bar
│   ├── WorkshopCard.tsx            # Workshop listing card
│   ├── MapView.tsx                 # Interactive map
│   ├── ReviewCard.tsx              # Review display
│   └── BookingCard.tsx             # Booking display
├── lib/
│   ├── types.ts                    # TypeScript types
│   ├── mock-data.ts                # Demo data
│   ├── utils.ts                    # Utility functions
│   └── supabase.ts                 # Supabase client
```

## 🎨 Design

- **Dark glassmorphic theme** with gradient accents
- **Animated UI** with slide-up, fade-in, and glow effects
- **Custom dark map tiles** from CartoDB
- **Responsive** — works on mobile, tablet, and desktop
- **Premium feel** — curated color palette, smooth transitions

## 📝 License

MIT
