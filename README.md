[![Telegram](https://img.shields.io/badge/Telegram-@fan__world__me-2CA5E0?style=flat-square&logo=telegram)](https://t.me/fan_world_me)   [![Discord](https://img.shields.io/badge/Discord-fan__world__me-5865F2?style=flat-square&logo=discord)](https://discord.com/users/1040301536036786248)   [![GitHub](https://img.shields.io/badge/GitHub-fan--world--me-181717?style=flat-square&logo=github)](https://github.com/fan-world-me)   [![Portfolio](https://img.shields.io/badge/Portfolio-fan--world--me.github.io-00e5ff?style=flat-square&logo=githubpages&logoColor=white)](https://fan-world-me.github.io/)

# Denim House Workspace

A modern e-commerce monorepo for "Denim House", featuring a React frontend and a Node.js/Express backend.

### 💭 More about this project

- 🛍️ **Catalog** — filterable product catalog (tags, size, color, price, category)
- 🔎 **Search** — by name, tags, or unique ID (`DNM-XXXXXXXX`)
- 🖼️ **Product Details** — size/color selection, image gallery
- 🛒 **Cart** — fully functional local storage-based cart
- 🔐 **Authentication** — JWT-based login and registration
- 💬 **Chat** — real-time-like chat with automated seller responses
- ✉️ **Contact Form** — email integration via Web3Forms
- 🌓 **Themes** — light and dark modes

---

### 🧰 Tech Stack

**Frontend**
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=flat-square&logo=shadcnui&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=flat-square&logo=reactquery&logoColor=white)
![Wouter](https://img.shields.io/badge/Wouter-router-00e5ff?style=flat-square)

**Backend**
![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)

**Workflow**
![pnpm](https://img.shields.io/badge/pnpm-workspaces-F69220?style=flat-square&logo=pnpm&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-validation-3E67B1?style=flat-square&logo=zod&logoColor=white)
![OpenAPI](https://img.shields.io/badge/OpenAPI-spec-6BA539?style=flat-square&logo=openapiinitiative&logoColor=white)

---

### 🗂️ Project Structure

Organized as a pnpm monorepo:

```
denim-shop-workspace/
├── artifacts/
│   ├── denim-shop/          — React 19 frontend (Vite, TypeScript, Tailwind CSS)
│   └── api-server/          — Node.js/Express 5 backend (in-memory storage)
└── lib/
    ├── api-client-react/    — auto-generated React Query hooks for API communication
    ├── api-zod/             — auto-generated Zod schemas for validation
    └── api-spec/            — OpenAPI specification (YAML)
```

---

### 🚀 Quick Start

**1. Prerequisites**

Node.js 20+ and pnpm:

```bash
npm install -g pnpm
```

**2. Install dependencies**

```bash
pnpm install
```

**3. Run the project**

You need to run both the API server and the frontend.

API server (terminal 1) — available at `http://localhost:8080`:

```bash
pnpm --filter @workspace/api-server run dev
```

Frontend (terminal 2) — available at `http://localhost:5173`:

```bash
pnpm --filter @workspace/denim-shop run dev
```

---

### 📄 License

[GPL-3.0](LICENSE) © [fan-world-me](https://github.com/fan-world-me)

---

Made with 🩵 in Ukraine 🇺🇦

[![Telegram](https://img.shields.io/badge/Telegram-@fan__world__me-2CA5E0?style=flat-square&logo=telegram)](https://t.me/fan_world_me)   [![Discord](https://img.shields.io/badge/Discord-fan__world__me-5865F2?style=flat-square&logo=discord)](https://discord.com/users/1040301536036786248)   [![Portfolio](https://img.shields.io/badge/Portfolio-fan--world--me.github.io-00e5ff?style=flat-square&logo=githubpages&logoColor=white)](https://fan-world-me.github.io/)
