# Inventory Vault

A FeathersJS API with a Vue frontend. An admin fills a vault with items. Players take items from the vault into their own inventory and return them later. The vault stock is kept up to date.

Made for Web Expert, WP3 (FeathersJS).

## Tech

- **Backend:** FeathersJS 5, Express, MongoDB, TypeBox, feathers-permissions
- **Frontend:** Vue 3, Vue Router, Pinia
- **Tests:** Mocha and c8

## Features

- Register and log in with email and password (JWT)
- Roles: `admin` and `player`
- Vault items with a class (weapon, defence, potion), a rarity and stats
- Input validation on every field
- Taking, changing and returning items updates the vault stock

## Getting started

**1. Start MongoDB** (Docker)

```bash
docker run -d --name inventory-vault-mongo --restart unless-stopped -p 27017:27017 -v inventory-vault-data:/data/db mongo:7
```

**2. Start the backend**: <http://localhost:3030>

```bash
cd backend
npm install
npm run dev
```

**3. Start the frontend**: <http://localhost:5173>

```bash
cd frontend
npm install
npm run dev
```

**4. Make an admin.** Register an account, then:

```bash
docker exec -it inventory-vault-mongo mongosh inventory-vault
db.users.updateOne({ email: "admin@vault.be" }, { $set: { permissions: ["admin"] } })
```

## API

All routes need a JWT token (`Authorization: Bearer <token>`), except register and login.

| Method | Route | Who |
|---|---|---|
| POST | `/users` | everyone (register) |
| POST | `/authentication` | everyone (login) |
| GET | `/vault`, `/vault/:id` | logged in |
| POST, PATCH, DELETE | `/vault`, `/vault/:id` | admin |
| GET, POST, PATCH, DELETE | `/inventory`, `/inventory/:id` | logged in (only your own items) |

Example requests are in `backend/requests.http` (WebStorm HTTP client).

## Tests

```bash
cd backend
npm run coverage
```

## Structure

```
inventory-vault/
├── backend/    Feathers API
└── frontend/   Vue + Pinia app
```
