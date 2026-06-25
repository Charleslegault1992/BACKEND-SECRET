# Backend Secret — Agence S.P.I.O.N.

## EQUIPE

- Eva Besette
- Marc-André Dufour
- Charles Legault

## INSTALLATION

executer `npm install`.
creer `.env` avec `DATABASE_URL`, `JWT_SECRET` et `PORT`.
generer `npx prisma generate`
demarer avec `npm run dev`.

## ROUTE

- `POST /agents`
- `GET /agents`
- `GET /agents/:id`
- `POST /auth/login`
- `GET /missions`
- `POST /missions` — CHEF
- `PATCH /missions/:id/assigner` — CHEF
- `DELETE /missions/:id` — CHEF

Les test sont dans `test.rest`
