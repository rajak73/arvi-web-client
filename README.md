# ArviWeb

ArviWeb is the public business website for Arvi Edibles. It showcases the product range, health benefits, and company story.

## Tech Stack
* Frontend: React.js (Vite), Tailwind CSS
* Static Data: Products loaded from `src/data/products.json`
* Forms: the Contact page POSTs inquiries to the ArviOps API (`${VITE_ARVIOPS_API_URL}/inquiries`)
* Deployment: Netlify (uses `public/_redirects`) or any static host that serves `404.html`

## Setup & Run Locally

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

From the repository root you can also run `npm run dev`, `npm run build` or `npm run lint`;
they forward to `client/`.

## Configuration

Copy `client/.env.example` to `client/.env`:

| Variable | Purpose |
|---|---|
| `VITE_ARVIOPS_API_URL` | Base URL of the ArviOps API, e.g. `https://your-arviops-api.example.com/api`. |

The ArviOps server only accepts browser requests from origins listed in its `CLIENT_URL`
setting (comma-separated). **Add this website's origin there**, otherwise every inquiry fails
with a CORS error and the form shows an error message.

## Deployment and client-side routes

The site uses React Router with clean URLs (`/products/2`, `/contact`). A static host must
serve `index.html` for those paths, otherwise a refresh or a shared link returns 404:

- **Netlify**: handled by `client/public/_redirects` (`/* /index.html 200`), copied into `dist/`.
- **GitHub Pages / other static hosts**: `npm run build` also writes `dist/404.html` (a copy of
  `index.html`), which GitHub Pages serves for unknown paths. On GitHub Pages this works with a
  custom domain or a user/organisation site; a project site under `/<repo>/` would also need
  Vite's `base` option and the router `basename`.

Unknown URLs inside the app show a "Page not found" page.

## Note on Architecture
Following the PRD guidelines, ArviWeb is entirely frontend-driven. The previous MERN stack implementation (including Express backend, MongoDB, and Admin CMS) has been completely removed to comply with strict public-website requirements.
