# Mini Social Post App
React (Vite) + Node/Express + MongoDB, styled with plain CSS.

## Features
Signup/login (hashed passwords, JWT), text and/or image posts, public feed,
like/unlike, comments, cursor pagination, responsive layout.

## Run locally (Node 18+)
1. `cd backend`, copy `.env.example` to `.env`, fill it, then `npm install && npm start`
2. `cd frontend`, copy `.env.example` to `.env`, then `npm install && npm run dev`
3. Open http://localhost:5173

## Deploy
1. **MongoDB Atlas:** create a free cluster and database user, allow access from 0.0.0.0/0 (needed for Render), copy the connection string.
2. **Render:** New Web Service, root directory `backend`, build `npm install`, start `npm start`, add `MONGO_URI` and `JWT_SECRET`.
3. **Vercel:** import the repo, root directory `frontend`, add `VITE_API_URL` = your Render URL (no trailing slash).

## GitHub
    git init && git add . && git commit -m "Mini social app"
    git branch -M main
    git remote add origin <your-repo-url>
    git push -u origin main
