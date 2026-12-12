# Admin Dashboard Backend

A beginner-friendly Node.js backend for an admin dashboard. It uses **Express** for the API and **MongoDB** (through Mongoose) to store data.

## 1. What each folder does

```text
admin-backend/
├── server.js                 Starts the backend
├── package.json              Project dependencies and commands
├── .env.example              Example environment settings
└── src/
    ├── app.js                Creates the Express app and adds routes
    ├── config/               Database and environment setup
    ├── models/               MongoDB collection structures
    ├── controllers/          Code that handles API requests
    ├── routes/               API URLs and their controllers
    ├── middleware/           Login check, validation and error handling
    ├── validators/           Rules for checking incoming data
    └── utils/                Small reusable helper functions
```

### How a request works

1. A frontend sends a request to an API URL.
2. A route file receives the request.
3. Middleware checks the login token and/or input data.
4. The controller performs the requested work using a model.
5. The backend sends a JSON response.

## 2. Install and run

You need Node.js and a MongoDB database.

```bash
npm install
```

Copy `.env.example` to a new file named `.env`. Add your MongoDB connection string and a secure JWT secret. Then set the first admin name and password.

```bash
npm run dev
```

For normal use without automatic restart:

```bash
npm start
```

## 3. Environment settings

| Setting | Meaning |
|---|---|
| `PORT` | Port used by the backend (default: 3000) |
| `CLIENT_URL` | Frontend URL allowed to call the API |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign login tokens; use at least 32 characters |
| `JWT_EXPIRES_IN` | Token lifetime (default: `1d`) |
| `BCRYPT_ROUNDS` | Password hashing strength (10–14) |
| `ADMIN_NAME` | Name for the first admin account |
| `ADMIN_PASSWORD` | Password for the first admin account |

Do not upload your real `.env` file or share its passwords/secrets.

## 4. API routes

For protected routes, send this header after logging in:

```text
Authorization: Bearer YOUR_TOKEN
```

| Method | URL | Login required | Purpose |
|---|---|---:|---|
| GET | `/health` | No | Check that the server is running |
| POST | `/postadminlogin` | No | Admin login; sends back a token |
| POST | `/changepassword` | Yes | Change the admin password |
| GET | `/states` | Yes | Get dashboard user and order data |
| GET | `/sales` | Yes | Get sales for the last six months |
| GET | `/products` | Yes | Get all products |
| POST | `/products` | Yes | Add a product |
| GET | `/products/:id` | Yes | Get one product |
| PUT | `/products/:id` | Yes | Update a product |
| DELETE | `/products/:id` | Yes | Delete a product |
| GET | `/users` | Yes | Get users; optional `?search=name` |
| POST | `/users` | Yes | Add a user |
| DELETE | `/users/:id` | Yes | Delete a user |
| GET | `/orders` | Yes | Get all orders |
| POST | `/orders` | Yes | Add an order |
| PATCH | `/orders/:id/status` | Yes | Change an order status |

## 5. Important notes

- Admin and user passwords are stored as bcrypt hashes, not plain text.
- Login uses JWT tokens. Changing the admin password invalidates older tokens.
- Five failed admin logins temporarily lock the account for 15 minutes.
- Request data is validated before it reaches the database.
- Security headers, CORS, request-size limits, NoSQL input cleaning and rate limits are enabled.
- The first admin is created from `.env` only if the database does not already contain an admin.

## 6. Useful commands

```bash
npm install       # Install required packages
npm run dev       # Start in development mode
npm start         # Start normally
```
