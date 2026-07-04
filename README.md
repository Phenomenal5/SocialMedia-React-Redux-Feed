# SocialMedia — React + Redux Feed

A responsive social-media feed app built with **React**, **Redux**, and **Tailwind CSS**. It runs entirely in the browser with static seed data, so there's no backend to set up — just open it and start interacting.

## ✨ Features

- **Create posts** — write text, attach an image (base64 preview), and share
- **Like / dislike** posts with live counts
- **Comment** on any post
- **Friends** list of suggested users
- **Notifications** page with an unread badge in the navbar (auto-marks read on open)
- **Profile** page with live stats (posts, likes, comments) computed from the store
- **Settings** page — editable profile form + preference toggles
- **Fully responsive** — collapsible sidebar with a mobile hamburger menu
- **404 page** for unknown routes

## 🛠️ Tech Stack

| Purpose | Tool |
| --- | --- |
| UI library | React 19 |
| State management | Redux (plain, no middleware) |
| Routing | React Router v7 |
| Styling | Tailwind CSS v4 |
| Icons | lucide-react |
| Build tool | Vite |

## 🚀 Getting Started

```bash
# install dependencies
npm install

# start the dev server
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

### Other scripts

```bash
npm run build     # production build → dist/
npm run preview   # preview the production build locally
npm run lint      # run ESLint
```

## 📦 Deployment

Because the app is fully client-side, you can deploy the `dist/` folder to any static host (Netlify, Vercel, GitHub Pages, etc.):

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout.jsx        # app shell: navbar + sidebar + content
│   ├── Navbar.jsx        # top bar with notifications & profile
│   ├── Sidebar.jsx       # navigation links (responsive)
│   ├── AddPost.jsx       # create-post form with image upload
│   └── PostList.jsx      # feed of posts, likes, comments
├── pages/
│   ├── Home.jsx          # AddPost + PostList
│   ├── Profile.jsx       # user profile & stats
│   ├── FriendsList.jsx   # suggested users
│   ├── Notifications.jsx # notification feed
│   └── Settings.jsx      # profile & preference settings
├── redux/
│   ├── store.js          # Redux store
│   ├── action.js         # action creators (pure & synchronous)
│   └── reducer.js        # root reducer
├── data/
│   └── seed.js           # static seed data (posts, users, notifications)
├── App.jsx               # routes
└── main.jsx              # entry point
```

## 📝 Notes

- State lives in memory, so it resets on page refresh.
- All data is seeded from `src/data/seed.js` — no API or database required.

---

Built as a portfolio project to demonstrate React, Redux, and responsive UI design.
