# धनSarthi Backend — Sprint 1

An Express and MongoDB foundation for धनSarthi. This sprint provides secure cookie-based authentication, role-aware authorization primitives, validation, security middleware, and a modular MVC layout for future financial modules.

## Prerequisites

- Node.js 18 or later
- A MongoDB Atlas database (or a reachable MongoDB deployment)

## Installation

```bash
cd backend
npm install
```

Copy the environment template and add your own values:

```bash
copy .env.example .env
```

On macOS or Linux use `cp .env.example .env`.

## Environment variables

| Variable | Description |
| --- | --- |
| `PORT` | API port; defaults to `5000` when omitted. |
| `MONGO_URI` | MongoDB Atlas connection string. |
| `JWT_SECRET` | Long, private secret used to sign 7-day authentication tokens. |
| `CLIENT_URL` | Exact frontend origin, e.g. `http://localhost:5173`. |
| `NODE_ENV` | `development` or `production`. Production enables secure cookies. |

`MONGO_URI` and `JWT_SECRET` are required for the server to start. Never commit `.env`.

## Running the server

```bash
npm run dev
```

For production:

```bash
npm start
```

Check the running API at `GET /api/v1/health`.

## Project structure

```text
backend/
├── src/
│   ├── config/db.js                 # MongoDB connection lifecycle
│   ├── controllers/auth.controller.js
│   ├── middleware/                  # auth, roles, validation, errors
│   ├── models/User.js
│   ├── routes/auth.routes.js
│   ├── utils/                       # JWT and async handler helpers
│   ├── validators/auth.validator.js
│   ├── app.js                       # Express/security configuration
│   └── server.js                    # startup and graceful shutdown
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Authentication flow

1. A user registers or logs in with the relevant endpoint.
2. The API validates input, hashes passwords with bcryptjs on registration, and signs a JWT for seven days.
3. The JWT is sent only in a `token` HTTP-only cookie (`SameSite=Strict`; `Secure` in production).
4. Protected routes use `authenticateUser` to verify the cookie and load the current user.
5. Future modules can apply `authorizeRoles(...roles)` after authentication for role-based access.
6. Logout clears the same cookie.

Passwords and JWTs are never included in JSON responses.

## API endpoints

All endpoints use the `/api/v1` prefix and return this envelope:

```json
{
  "success": true,
  "message": "...",
  "data": {}
}
```

Errors use `success: false`, a human-readable `message`, and an `errors` array.

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| `GET` | `/api/v1/health` | No | Health check. |
| `POST` | `/api/v1/auth/register` | No | Create a user and set the authentication cookie. |
| `POST` | `/api/v1/auth/login` | No | Authenticate a user and set the authentication cookie. |
| `POST` | `/api/v1/auth/logout` | No | Clear the authentication cookie. |
| `GET` | `/api/v1/auth/me` | Cookie | Return the current user. |

### Registration body

```json
{
  "fullName": "Aditi Sharma",
  "email": "aditi@example.com",
  "phone": "9876543210",
  "password": "Strong@123",
  "role": "working-professional"
}
```

Allowed roles are `student`, `working-professional`, and `business`. Passwords must contain 8–20 characters with uppercase, lowercase, numeric, and special characters.

## Deployment notes

- Configure the frontend's deployed URL as `CLIENT_URL` so credentialed CORS is restricted to that origin.
- Set `NODE_ENV=production` on Render or Railway to enable secure cookies.
- Use a MongoDB Atlas connection string stored only in the deployment environment.
- When deploying the frontend and backend on different sites, serve them over HTTPS and configure the frontend HTTP client to send credentials.
