# Classical Art Museum

A whitelabel museum exhibition and collection showcase built with **React + Vite** (`/client`), **Express.js** (`/server`), **Tailwind CSS**, and a centralized configuration module (`appconfig.js`) shared across frontend and backend.

## Architecture

- **`appconfig.js`**: Centralized ES Module configuration defining branding, theme tokens, navigation sitemap, hero showcase, About dialog statement, exhibitions, collections, artists, visit hours/tickets, and API endpoints.
- **`client/`**: React frontend with Vite and Tailwind CSS implementing the Home wireframe, six-branch museum navigation (`About Us`, `Exhibitions`, `Collections`, `Visit Us`, `Contact`, `Artist`), About modal dialog, and artwork accession detail modal.
- **`server/`**: Express backend serving `/api/config`, `/api/catalog`, `/api/reservations`, and `/api/contact`, with Vite middleware in development and `dist/` static serving in production.

## Run Locally

**Prerequisites:** Node.js 20+

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server (Express + Vite on port `3000`):
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser. *(No `GEMINI_API_KEY` is required for this application.)*

## Production Build & Start

1. Build the React frontend:
   ```bash
   npm run build
   ```
2. Start the production Express server:
   ```bash
   NODE_ENV=production npm start
   ```
