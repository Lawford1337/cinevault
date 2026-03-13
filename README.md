#  CineVault

Cinema management app with **MongoDB** (movies) + **PostgreSQL** (users & reviews).

## Stack
- **Frontend**: React 18 + nginx
- **Backend**: Node.js + Express
- **DB 1**: MongoDB 7 — stores films (flexible schema)
- **DB 2**: PostgreSQL 16 — stores users & reviews (relational)

## Quick Start

```bash
# Clone / unzip the project, then:
docker compose up --build

# App will be available at:
http://localhost:3000

# Seed demo movies (run once after startup):
curl http://localhost:5000/api/seed
```

## API Endpoints

### Movies (MongoDB)
| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/movies | List all movies |
| GET | /api/movies?search=blade | Search by title |
| GET | /api/movies?genre=Sci-Fi | Filter by genre |
| GET | /api/movies/:id | Get single movie |
| POST | /api/movies | Add movie |
| PUT | /api/movies/:id | Update movie |
| DELETE | /api/movies/:id | Delete movie |

### Reviews (PostgreSQL)
| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/reviews/movie/:movieId | Reviews for a film |
| POST | /api/reviews | Add review |
| DELETE | /api/reviews/:id | Delete review |

### Users (PostgreSQL)
| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/users | All users |
| POST | /api/users | Create user |

## Ports
- `3000` — React app (nginx)
- `5000` — Node API
- `27017` — MongoDB
- `5432` — PostgreSQL
