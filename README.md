# Admin Dashboard — Frontend + Backend

This folder contains the React/Vite frontend and the Express/MongoDB backend connected together.

## Requirements
- Node.js 20.19+ or 22.12+ (Vite 8 requirement)
- MongoDB local installation or a MongoDB Atlas database

## 1. Configure the backend
Open a terminal in `backend`:

```bash
npm install
```

Copy `backend/.env.example` to `backend/.env` and set these values:

```env
NODE_ENV=development
PORT=3000
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb://127.0.0.1:27017/admin_dashboard
JWT_SECRET=replace-with-a-random-secret-at-least-32-characters-long
JWT_EXPIRES_IN=1d
BCRYPT_ROUNDS=12
ADMIN_NAME=admin
ADMIN_PASSWORD=ChooseStrongPass123
```

For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string. Use your own strong admin password and a random JWT secret. Do not commit or share `backend/.env`.

Start backend:

```bash
npm run dev
```

Check it at http://localhost:3000/health (expected JSON: `{"status":"ok"}`). On first start, the backend creates the admin account if the database has no admin yet.

## 2. Configure and start the frontend
Open a second terminal in `frontend`:

```bash
npm install
```

Optionally copy `frontend/.env.example` to `frontend/.env`. The default API URL is `http://localhost:3000`.

Start frontend:

```bash
npm run dev
```

Open http://localhost:5173 and log in using `ADMIN_NAME` and `ADMIN_PASSWORD` from `backend/.env`.

## Connected API routes
All protected routes automatically send the saved JWT as `Authorization: Bearer <token>`.

| Feature | API calls |
|---|---|
| Login | `POST /postadminlogin` |
| Change admin password | `POST /changepassword` |
| Dashboard | `GET /states`, `GET /sales`, `GET /products` |
| Products | `GET /products`, `POST /products`, `GET /products/:id`, `PUT /products/:id`, `DELETE /products/:id` |
| Users | `GET /users`, `POST /users`, `DELETE /users/:id` |
| Orders | `GET /orders`, `POST /orders`, `PATCH /orders/:id/status` |
| Health | `GET /health` |

The Orders page lists orders and updates order status. The backend exposes `POST /orders` for order creation; this admin dashboard currently has no order-creation form because the supplied frontend did not contain an order-entry workflow.

## Troubleshooting
- `Missing required env variables`: create `backend/.env` and set `MONGO_URI` and `JWT_SECRET`.
- MongoDB connection error: start local MongoDB or check the Atlas URI, network access list, and database credentials.
- CORS error: ensure `CLIENT_URL=http://localhost:5173` matches the frontend URL.
- Login rejected: use the admin credentials configured on the first successful backend startup. If an admin already exists in the database, changing `ADMIN_PASSWORD` does not overwrite that account.
