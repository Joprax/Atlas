# 🗺️ Atlas

> *Leave a note. Pin a memory. Let it stay.*

Atlas is an anonymous, community-driven map where people can pin unsaid thoughts, letters, and messages to real places in the world. Whether it's a message to an old home, a love letter to a street corner, or a note for a stranger — Atlas lets you leave a piece of yourself somewhere on the map.

---

## ✨ Features

- 📌 **Drop pins anywhere on the map** — click to leave a note on any location
- 🗺️ **Real map data** — powered by Leaflet, OpenStreetMap, and Carto Voyager tiles
- 👤 **Anonymous accounts** — no email needed, just a username and password
- 💬 **Read others' notes** — see what people have left behind in a place
- 🛡️ **Content moderation** — profanity filter with custom Cebuano/Filipino word support
- ⏳ **2-hour delete rule** — pins can only be deleted after 2 hours, making every note feel intentional
- 📋 **My Pins sidebar** — view and manage all the notes you've left
- ⚡ **Real-time updates** — new pins appear live without refreshing

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + Vite |
| Animations | Motion (formerly Framer Motion) |
| Map | Leaflet + React Leaflet v5 |
| Tiles | Carto Voyager (OpenStreetMap) |
| Backend | Supabase (Auth + Database) |
| Moderation | bad-words + custom word list |
| Deployment | Vercel |

---

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/yourusername/atlas.git
cd atlas

# Install dependencies
npm install

# Set up your environment variables
cp .env.example .env
# Add your Supabase URL and anon key to .env

# Run locally
npm run dev
```

---

## 🔧 Environment Variables

Create a `.env` file in the root with:

```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

---

## 📍 Current Coverage

Atlas is currently focused on **Cebu, Philippines** 🇵🇭 with plans to expand coverage globally in future versions.

---

## 🗓️ Roadmap

- [ ] Global map coverage
- [ ] Pin reactions (like, heart)
- [ ] Image attachments on pins
- [ ] Pin expiry / time-limited notes
- [ ] Better AI-powered content moderation
- [ ] Mobile app version

---

## 📄 License

MIT License — free to use, modify, and share.

---

*Built with 💙 in Cebu City, Philippines.*
