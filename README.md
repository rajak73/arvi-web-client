# ArviWeb

ArviWeb is the public business website for Arvi Edibles. It showcases the product range, health benefits, and company story.

## Tech Stack
* Frontend: React.js (Vite), Tailwind CSS
* Static Data: Products loaded from `src/data/products.json`
* Forms: EmailJS/Formspree integration (see `src/pages/Contact.jsx`)
* Deployment: Ready for Netlify or GitHub Pages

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

## Note on Architecture
Following the PRD guidelines, ArviWeb is entirely frontend-driven. The previous MERN stack implementation (including Express backend, MongoDB, and Admin CMS) has been completely removed to comply with strict public-website requirements.
