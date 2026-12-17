# server

Express + PostgreSQL (Sequelize) REST API — a modular monolith. See the [root README](../README.md) for architecture, endpoints, environment variables and deployment.

```bash
cp .env.example .env
npm install
npm run seed              # tables + admin user
npm run dev               # nodemon
npm run check:boundaries  # verify module boundaries
```
