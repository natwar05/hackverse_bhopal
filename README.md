# Learning Buddy

A student learning app with a React frontend, an Express API, MongoDB storage, and Gemini-powered study tools.

## Requirements

- Node.js 18 or newer
- MongoDB locally, or a MongoDB connection string
- A Gemini API key for AI explanations, note summaries, and quiz generation

## Run locally

1. In `backend`, copy `.env.example` to `.env` and set `JWT_SECRET`, `MONGO_URI`, and `GEMINI_API_KEY`.
2. In `frontend`, copy `.env.example` to `.env` if needed. The Vite proxy defaults to `http://localhost:5000`.
3. Install dependencies and run each service in its own terminal:

   ```powershell
   cd backend
   npm install
   npm run dev
   ```

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

4. Open the URL printed by Vite (normally `http://localhost:5173`).

For a deployed frontend, set `VITE_API_URL` to the deployed API base URL, including `/api`. Configure the backend's `CLIENT_URL`, `MONGO_URI`, `JWT_SECRET`, and `GEMINI_API_KEY` for that deployment.

## Deploy to Vercel

The root Vercel project builds the Vite frontend and serves the Express API through a Vercel Function. Import this repository with the project root set to the repository root. Configure these production environment variables in Vercel:

- `MONGO_URI`: a MongoDB Atlas connection string reachable from Vercel
- `JWT_SECRET`: a long, random production-only secret
- `GEMINI_API_KEY`: a Gemini API key
- `NODE_ENV`: `production`

The app uses `/api` on the same Vercel domain, so `VITE_API_URL` does not need to be set for this deployment.
