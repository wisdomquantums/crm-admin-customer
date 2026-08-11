# WisdomQuantums CRM

A full-stack CRM system with two separate portals — **Admin** and **Customer**.

---

## Project Structure

```
Admin-Customer-CRM/
├── backend/          ← Shared Express API (auth + admin routes + customer routes)
└── frontend/         ← React + Vite (admin pages + customer pages)
```

---

## Branching Strategy

| Branch             | Owner            | Purpose                                |
|--------------------|------------------|----------------------------------------|
| `main`             | Both             | Stable, production-ready code          |
| `feature/admin`    | Admin Developer  | All admin frontend + backend work      |
| `feature/customer` | Customer Developer | All customer frontend + backend work |

> **Rule:** Never push directly to `main`. Always work on your feature branch and raise a PR.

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
# do your work...
git add .
git commit -m "feat(admin): your message"
git push origin feature/admin
```

### Customer Developer
```bash
git checkout feature/customer
# do your work...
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

## File Ownership

### Admin Developer owns:
**Frontend:**
- `frontend/src/components/layout/` — AdminLayout, Sidebar, Topbar
- `frontend/src/pages/Dashboard.jsx` + `Dashboard.css`
- `frontend/src/pages/LeadsPage.jsx` + `Leads.css`
- `frontend/src/pages/ClientsPage.jsx` + `Clients.css`
- `frontend/src/pages/ContactsPage.jsx` + `Contacts.css`
- `frontend/src/pages/FollowupsPage.jsx` + `Followups.css`
- `frontend/src/pages/ProjectsPage.jsx` + `Projects.css`
- `frontend/src/pages/TasksPage.jsx` + `Tasks.css`
- `frontend/src/data/dashboardData.js`
- `frontend/src/data/leadsData.js`
- `frontend/src/data/clientsData.js`
- `frontend/src/data/contactsData.js`
- `frontend/src/data/followupsData.js`
- `frontend/src/data/projectsData.js`
- `frontend/src/data/tasksData.js`

**Backend:**
- `backend/src/routes/adminRoutes.js`
- `backend/src/controllers/adminController.js` *(to be created)*

---

### Customer Developer owns:
**Frontend:**
- `frontend/src/components/customer/` — CustomerLayout, CustomerSidebar, CustomerTopbar
- `frontend/src/pages/customer/` — all customer pages
- `frontend/src/data/customerData.js`

**Backend:**
- `backend/src/routes/customerRoutes.js`
- `backend/src/controllers/customerController.js` *(to be created)*

---

### Shared (coordinate before changing):
- `frontend/src/App.jsx` — routing
- `frontend/src/context/AuthContext.jsx`
- `frontend/src/components/auth/ProtectedRoute.jsx`
- `frontend/src/api/authApi.js`
- `backend/src/app.js`
- `backend/src/middleware/auth.js`
- `backend/src/middleware/errorHandler.js`
- `backend/src/controllers/authController.js`
- `backend/src/data/users.js`
- `backend/src/utils/jwt.js`

> If you need to change a shared file, **communicate with the other developer first** or raise a PR with a clear description.

---

## Local Setup

### Backend
```bash
cd backend
npm install
# Create .env from .env.example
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

| Endpoint                     | Role Required  |
|------------------------------|----------------|
| `POST /api/auth/login`       | Public         |
| `GET  /api/auth/me`          | Any (logged in)|
| `GET  /api/admin/dashboard`  | super_admin    |
| `GET  /api/admin/users`      | super_admin    |
| `GET  /api/customer/dashboard` | customer     |
| `GET  /api/customer/invoices`  | customer     |
| `GET  /api/customer/services`  | customer     |
