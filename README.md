# Mini Social Post App

A simple social feed where users can sign up, share text or photos, and like and comment on posts.
Built for the 3W Full Stack Internship Assignment (Task 1).

**Live app:** _add your Vercel link_
**API:** _add your Render link_

## Features
- Signup and login with email and password (hashed with bcrypt, JWT sessions)
- Create a post with text, an image, or both
- Public feed showing all users' posts
- Like/unlike and comment, with usernames saved and instant UI updates
- "Load more" cursor pagination
- Responsive layout with Framer Motion animations

## Tech stack
| Part | Technology |
|---|---|
| Frontend | React (Vite), plain CSS, Framer Motion |
| Backend | Node.js, Express |
| Database | MongoDB Atlas (Mongoose) |

## Folder structure
    backend/
      server.js      API routes and authentication
      models.js      User and Post schemas
    frontend/src/
      App.jsx        Layout and login state
      api.js         API request helper
      components/    Auth, Feed, CreatePost, PostCard

## Run locally
Requires Node.js 18 or newer.

**Backend**

    cd backend
    npm install
    npm start

Create `backend/.env` first:

    MONGO_URI=your_mongodb_connection_string/minisocial
    JWT_SECRET=your_long_random_secret
    PORT=5000

**Frontend** (in a second terminal)

    cd frontend
    npm install
    npm run dev

Create `frontend/.env` first:

    VITE_API_URL=http://localhost:5000

Then open http://localhost:5173.

In `MONGO_URI`, the database name (`minisocial`) goes after `.mongodb.net/` and before any `?`.

## API endpoints
| Method | Endpoint | Login needed | Purpose |
|---|---|---|---|
| POST | `/api/signup` | No | Create an account |
| POST | `/api/login` | No | Log in |
| GET | `/api/posts?before=<id>` | No | Get 5 posts |
| POST | `/api/posts` | Yes | Create a post |
| POST | `/api/posts/:id/like` | Yes | Like or unlike |
| POST | `/api/posts/:id/comment` | Yes | Add a comment |

## Database
Two collections:
- **users:** username, email, hashed password
- **posts:** username, text, image (compressed base64), likes, comments

## Deployment
- **Database:** MongoDB Atlas, with network access allowing Render
- **Backend:** Render, root directory `backend`, build `npm install`, start `npm start`, variables `MONGO_URI` and `JWT_SECRET`
- **Frontend:** Vercel, root directory `frontend`, variable `VITE_API_URL` set to the Render URL without a trailing slash