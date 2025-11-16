# Tracker Server

Simple Node.js Express application scaffold with a basic health check endpoint.

## Project Structure

- `src/server.js` – Entry point bootstrapping the HTTP server.
- `src/app.js` – Express application wiring common middleware and routes.
- `src/config/` – Configuration utilities (currently just server port settings).
- `src/routes/` – Route definitions grouped by feature (auth).
- `src/controllers/` – Request handlers mapping routes to services.
- `src/services/` – Business logic layer (auth logic).
- `src/database/` – Mongoose connection helpers.

## Getting Started

```bash
npm install
npm run dev
```

By default the server listens on `http://localhost:3000`. Configure the MongoDB connection with the `MONGO_URI` environment variable (defaults to `mongodb://localhost:27017/tracker`).

During development the app runs via `nodemon`, automatically reloading on changes. CORS is enforced using the configured allowed origins; customize values with the environment variables below.

### Environment Variables

| Variable | Description | Default |
| --- | --- | --- |
| `MONGO_URI` | Mongo connection string | `mongodb://localhost:27017/tracker` |
| `MONGO_DB` | Database name | `tracker` |
| `JWT_SECRET` | Secret key for JWT signing | `changeme-in-production` |
| `JWT_EXPIRES_IN` | Token lifetime (JWT) | `7d` |
| `CORS_ORIGINS` | Comma-separated list of allowed origins (`*` to allow all) | `*` |
| `CORS_ALLOW_CREDENTIALS` | Enable credentialed requests (`true`/`false`) | `false` |
| `ADMIN_NAME` | Default admin display name (used when seeding) | `Administrator` |
| `ADMIN_EMAIL` | Default admin email (required to auto-seed) | _required_ |
| `ADMIN_PASSWORD` | Default admin password (required to auto-seed) | _required_ |
| `SMTP_HOST` | SMTP server hostname | _required_ |
| `SMTP_PORT` | SMTP server port | `587` |
| `SMTP_SECURE` | Use TLS (set to `true` for port 465) | `false` |
| `SMTP_USER` | SMTP username | _required_ |
| `SMTP_PASS` | SMTP password | _required_ |
| `EMAIL_FROM` | From address used in emails | `SMTP_USER` |

## Auth API

All routes are prefixed with `/auth`.

- `POST /auth/sign-up` – body: `{ name, email, password, confirmPassword }`
- `POST /auth/sign-in` – body: `{ email, password }`
- `POST /auth/forgot-password` – body: `{ email }`
- `POST /auth/verify-token` – body: `{ token }`

Forgot password requests issue a temporary password, store it hashed in MongoDB, and email the plain text password to the user via the configured SMTP server.

## Department API

All routes are prefixed with `/department`.

- `POST /department` – body: `{ name, description, createdBy }`
- `GET /department` – list all departments
- `GET /department/:id` – fetch a department by id
- `PUT /department/:id` – body: `{ name?, description? }`
- `DELETE /department/:id` – remove a department

