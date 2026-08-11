# WisdomQuantums CRM

A full-stack CRM system with two separate portals — **Admin** and **Customer**.

---

## Project Structure

```
Admin-Customer-CRM/
├── backend/
│   └── src/
│       ├── admin/                  ← Admin feature (Admin Developer owns)
│       │   ├── controllers/
│       │   │   └── adminController.js
│       │   └── routes/
│       │       └── adminRoutes.js
│       ├── customer/               ← Customer feature (Customer Developer owns)
│       │   ├── controllers/
│       │   │   └── customerController.js
│       │   └── routes/
│       │       └── customerRoutes.js
│       ├── controllers/            ← Shared auth controller
│       │   └── authController.js
│       ├── shared/                 ← Shared backend code (coordinate before changing)
│       │   ├── data/
│       │   │   └── users.js
│       │   ├── middleware/
│       │   │   ├── auth.js
│       │   │   └── errorHandler.js
│       │   ├── routes/
│       │   │   └── authRoutes.js
│       │   └── utils/
│       │       └── jwt.js
│       └── app.js
│
└── frontend/
    └── src/
        ├── features/
        │   ├── admin/              ← Admin feature (Admin Developer owns)
        │   │   ├── components/
        │   │   │   ├── AdminLayout.jsx / .css
        │   │   │   ├── Sidebar.jsx / .css
        │   │   │   └── Topbar.jsx / .css
        │   │   ├── data/
        │   │   │   ├── dashboardData.js
        │   │   │   ├── leadsData.js
        │   │   │   ├── clientsData.js
        │   │   │   ├── contactsData.js
        │   │   │   ├── followupsData.js
        │   │   │   ├── projectsData.js
        │   │   │   └── tasksData.js
        │   │   ├── hooks/          ← Admin custom hooks (add here)
        │   │   └── pages/
        │   │       ├── Dashboard.jsx / .css
        │   │       ├── LeadsPage.jsx / Leads.css
        │   │       ├── ClientsPage.jsx / Clients.css
        │   │       ├── ContactsPage.jsx / Contacts.css
        │   │       ├── FollowupsPage.jsx / Followups.css
        │   │       ├── ProjectsPage.jsx / Projects.css
        │   │       ├── TasksPage.jsx / Tasks.css
        │   │       └── Login.jsx / .css
        │   └── customer/           ← Customer feature (Customer Developer owns)
        │       ├── components/
        │       │   ├── CustomerLayout.jsx / .css
        │       │   ├── CustomerSidebar.jsx / .css
        │       │   └── CustomerTopbar.jsx / .css
        │       ├── data/
        │       │   └── customerData.js
        │       ├── hooks/          ← Customer custom hooks (add here)
        │       └── pages/
        │           └── CustomerDashboard.jsx / .css
        ├── shared/                 ← Shared frontend code (coordinate before changing)
        │   ├── api/
        │   │   └── authApi.js
        │   ├── components/
        │   │   └── auth/
        │   │       └── ProtectedRoute.jsx
        │   └── context/
        │       └── AuthContext.jsx
        ├── App.jsx                 ← Main routing (shared — coordinate)
        ├── main.jsx
        └── index.css
```

---

## Branching Strategy

| Branch             | Owner              | Purpose                                  |
|--------------------|--------------------|------------------------------------------|
| `main`             | Both               | Stable, production-ready code            |
| `feature/admin`    | Admin Developer    | All admin frontend + backend work        |
| `feature/customer` | Customer Developer | All customer frontend + backend work     |

> **Rule:** Never push directly to `main`. Always work on your feature branch and raise a PR.

---

## File Ownership

### Admin Developer owns
**Frontend:**
- `frontend/src/features/admin/` — everything inside

**Backend:**
- `backend/src/admin/` — routes + controllers

---

### Customer Developer owns
**Frontend:**
- `frontend/src/features/customer/` — everything inside

**Backend:**
- `backend/src/customer/` — routes + controllers

---

### Shared — coordinate before changing
| File/Folder                              | Why it's shared                  |
|------------------------------------------|----------------------------------|
| `frontend/src/App.jsx`                   | Routing for both portals         |
| `frontend/src/shared/context/AuthContext.jsx` | Auth state for both portals |
| `frontend/src/shared/api/authApi.js`     | Login/logout API calls           |
| `frontend/src/shared/components/auth/ProtectedRoute.jsx` | Route guard |
| `backend/src/app.js`                     | Route mounting                   |
| `backend/src/controllers/authController.js` | Login logic               |
| `backend/src/shared/middleware/auth.js`  | JWT protect + restrictTo         |
| `backend/src/shared/middleware/errorHandler.js` | Global error handler    |
| `backend/src/shared/data/users.js`       | In-memory user store             |
| `backend/src/shared/utils/jwt.js`        | Token sign/verify                |
| `backend/src/shared/routes/authRoutes.js` | Auth endpoints                  |

> If you need to change a shared file, **communicate with the other developer first** or raise a PR with a clear description.

---

## Git Workflow

### First-time Setup (both developers)
```bash
git clone <repo-url>
cd Admin-Customer-CRM
```

### Admin Developer
```bash
git checkout feature/admin
# work inside frontend/src/features/admin/ and backend/src/admin/
git add .
git commit -m "feat(admin): your message"
git push origin feature/admin
```

### Customer Developer
```bash
git checkout feature/customer
# work inside frontend/src/features/customer/ and backend/src/customer/
git add .
git commit -m "feat(customer): your message"
git push origin feature/customer
```

### Syncing with main (to avoid merge conflicts)
```bash
git checkout feature/admin        # or feature/customer
git fetch origin
git merge origin/main
```

---

## Local Setup

### Backend
```bash
cd backend
npm install
# Copy .env.example to .env and fill in values
cp .env.example .env
npm run dev       # starts on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev       # starts on http://localhost:5173
```

---

## Test Credentials

| Role        | Email                        | Password       |
|-------------|------------------------------|----------------|
| Super Admin | admin@wisdomquantums.com     | Admin@1234     |
| Customer    | abc@abcpvtltd.com            | Customer@1234  |

---

## API Overview

| Endpoint                       | Role Required  |
|--------------------------------|----------------|
| `POST /api/auth/login`         | Public         |
| `GET  /api/auth/me`            | Any (logged in)|
| `POST /api/auth/logout`        | Any (logged in)|
| `GET  /api/admin/dashboard`    | super_admin    |
| `GET  /api/admin/users`        | super_admin    |
| `GET  /api/customer/dashboard` | customer       |
| `GET  /api/customer/invoices`  | customer       |
| `GET  /api/customer/services`  | customer       |
