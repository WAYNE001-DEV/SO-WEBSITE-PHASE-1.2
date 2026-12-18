Flyway migrations live in `backend/src/main/resources/db/migration` so they ship inside the backend jar.
Add new ones as `V3__description.sql`, `V4__...`. Never edit a migration that has already been applied.
