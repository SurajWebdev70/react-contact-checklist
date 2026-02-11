# Contact Tasks – React + Vite
# Vercel Deploy live Project Link : https://suraj-to-do-app.vercel.app/
A compact contact-first todo app built with React 19 and Vite 7. Add tasks with name, email, phone, address, and an optional note; track completion, and manage the list with instant feedback.

## Features
- Two-panel flow: list view with progress pill and form view with validation for required fields.
- Toggle completion, delete items, and see real-time done/total counts.
- Prefilled sample contacts to illustrate formatting and layout.
- Responsive styling (App.css) with gradient background and card-based UI.
- Zero backend: data lives in component state for fast local testing.

## Quickstart
```bash
npm install
npm run dev
```
- Open the dev server URL shown in the terminal (default http://localhost:5173).

## Scripts
- `npm run dev` – start Vite dev server with React Fast Refresh.
- `npm run build` – production build to `dist/`.
- `npm run preview` – serve the built app locally.
- `npm run lint` – run ESLint rules from `eslint.config.js`.

## Project structure (key files)
- `src/App.jsx` – UI logic: page toggle (list/form), in-memory tasks, validation, actions.
- `src/App.css` – gradient background, card layout, responsive tweaks.
- `public/` – static assets served as-is.

## Deployment notes
- Static build: deploy contents of `dist/` to any static host (GitHub Pages, Netlify, Vercel, etc.).
- No persistent storage; if you need it, wire the form handlers to an API or localStorage before shipping.

## Roadmap ideas
- Add localStorage persistence.
- Input masks / validation for phone and email.
- Filter/search and sorting for larger task lists.
