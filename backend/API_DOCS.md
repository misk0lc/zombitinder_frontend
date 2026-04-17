# ZombiTinder Backend API Documentation

**Base URL:** `http://localhost:8000/api`

All protected routes require the header:
```
Authorization: Bearer {token}
```

## Test Accounts (seeded)

| Email | Password | Type |
|---|---|---|
| rick@zombie.com | password123 | zombie |
| zara@zombie.com | password123 | zombie |
| dave@zombie.com | password123 | zombie |
| sarah@survivor.com | password123 | survivor |
| tom@survivor.com | password123 | survivor |
| lucy@survivor.com | password123 | survivor |

---

## Auth

### POST `/register`
```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "password_confirmation": "string"
}
```
**Response 201:**
```json
{
  "user": { "id": 1, "name": "...", "email": "..." },
  "token": "1|abc..."
}
```

### POST `/login`
```json
{
  "email": "string",
  "password": "string"
}
```
**Response 200:** same as register

### POST `/logout` 🔒
**Response 200:** `{ "message": "Logged out" }`

### GET `/me` 🔒
**Response 200:** User object with `profile` relation

---

## Profile

### GET `/profile` 🔒
Get own profile.

### POST `/profile` 🔒
Create profile (once).
```json
{
  "type": "zombie|survivor",
  "nickname": "string",
  "bio": "string|null",
  "image_url": "string|null",
  "age": "number|null"
}
```
`status` is auto-set: `undead` for zombie, `alive` for survivor.

### PUT `/profile` 🔒
Update own profile (nickname, bio, image_url, age).

### GET `/profiles` 🔒
List available profiles to swipe (excludes self, already-swiped, and dead users).

**Response 200:** Array of profile objects with `user` relation.

---

## Swipe

### POST `/swipes` 🔒
```json
{
  "swiped_id": 2,
  "direction": "like|dislike"
}
```
**Response 201:**
```json
{
  "swipe": { ... },
  "matched": true|false
}
```
**Validations:**
- Cannot swipe yourself (422)
- Cannot swipe same user twice (422)

---

## Matches

### GET `/matches` 🔒
**Response 200:** Array of:
```json
{
  "match_id": 1,
  "matched_at": "2026-04-17T...",
  "other_user": {
    "id": 2,
    "name": "...",
    "profile": { ... }
  }
}
```

---

## Messages

### GET `/matches/{matchId}/messages` 🔒
Returns messages ordered by time, each with `sender` (id, name).

### POST `/matches/{matchId}/messages` 🔒
```json
{
  "body": "string (max 2000)"
}
```
**Response 201:** Message object with sender.

---

## Events

### POST `/matches/{matchId}/eat` 🔒
Trigger the "eat" event. Only works if:
- Match exists and includes current user
- One user is zombie, other is survivor
- Survivor is not already dead

**Response 201:**
```json
{
  "message": "Rotting Rick ate Survivor Sarah!",
  "event": { ... }
}
```

### GET `/events` 🔒
List all eat events involving the current user.

---

## Running the backend

```bash
# Install dependencies
composer install

# Copy .env and set DB credentials
cp .env.example .env
php artisan key:generate

# Run migrations + seed
php artisan migrate:fresh --seed

# Start server
php artisan serve
```

The API will be available at `http://localhost:8000/api`.
