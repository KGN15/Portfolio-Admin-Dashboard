# 🛡️ Portfolio Admin Dashboard

> **Original project by [Mashhudur Rahman](https://github.com/mashhudur)**
> If you use or reference this code, please give proper credit. 🙏

---

## 🔗 Live Demo

🔗 [admin.mashhudur.vercel.app](https://admin.mashhudur.vercel.app) *(update after deploy)*

---

## ✨ Features

- 🔐 **Secure Admin Login** — JWT-based authentication
- 📋 **View All Orders / Messages** — from portfolio contact form
- 🔍 **Search & Filter** — by category (SEO, Web App, Backend, Full Stack) or time
- ➕ **Add New Projects** — with title, description, tags, image, repo & live link
- 🗑️ **Delete Projects** — manage your live portfolio projects
- 📊 **Dashboard Overview** — clean admin panel UI

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | React.js |
| Animations | Framer Motion |
| Icons | Lucide React |
| HTTP Client | Axios |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| Auth | JWT (via backend) |

---

## 📁 Project Structure

```
admin/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── ProjectCard.jsx
│   │   └── MessageCard.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   └── Projects.jsx
│   ├── App.jsx
│   └── main.jsx
├── .env
├── .gitignore
└── package.json
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root:

```dotenv
VITE_API_URL=https://your-backend.onrender.com
```

---

## 🏃 Run Locally

```bash
git clone https://github.com/mashhudur/portfolio-admin.git
cd portfolio-admin
npm install
npm run dev
```

> ⚠️ Admin runs on `http://localhost:5174` by default.
> Make sure backend `.env` has `ADMIN_URL=http://localhost:5174`

---

## 🔐 Default Login (Dev Only)

```
Email:    your-email@gmail.com
Password: change-before-production ⚠️
```

> Never use default credentials in production!

---

## 📦 Build for Production

```bash
npm run build
```

---

## 🙏 Credit

This admin panel was built as part of **Mashhudur Rahman's** portfolio system.
Original repository: [github.com/mashhudur](https://github.com/mashhudur)

---

## 📄 License

MIT License — Use with credit to the original author.
