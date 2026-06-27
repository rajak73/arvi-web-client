# ArviWeb - Business Website for Arvi Edibles

ArviWeb is a professional business website for Arvi Edibles, an edible oils company. The website showcases edible oil products, health benefits, usage information, company details, and allows customers or distributors to submit product inquiries.

## Project Scope

This project is built according to the ArviWeb PRD.

The website includes:
- Home page
- Product catalog
- Product search and category filter
- Product detail page
- Health Benefits and Usage page
- About Us page
- Contact and Order Inquiry form
- Admin dashboard for client-side content management

## Public Website Features

- Company introduction and brand story
- Hero banner with featured product image
- Product catalog with product photos
- Product category filter
- Product search
- Product detail page
- Health benefits and usage recommendations
- Pack sizes display
- Contact inquiry form
- Mobile responsive layout
- SEO-friendly page titles and meta descriptions

## Admin Features

- Admin login
- Add, edit, delete products
- Search products in admin panel
- Upload product images
- Upload company logo
- Update company name
- Update brand colors
- Update phone number
- Update WhatsApp number
- Update address
- Update admin email
- View customer inquiries
- Search customer inquiries
- Update inquiry status
- Delete inquiries

## Tech Stack

Frontend:
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios
- React Helmet Async

Backend:
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer for image upload

## Out of Scope

As per the project requirement, this project does not include:
- Online payment
- E-commerce cart
- Customer login
- Order tracking
- Inventory management

## Local Setup

Backend setup:

1. Open terminal.
2. Go to server folder.
3. Install packages.
4. Seed database.
5. Start backend.

Commands:

cd server
npm install
npm run seed
npm run dev

Backend runs on:

http://localhost:5001

Frontend setup:

1. Open another terminal.
2. Go to client folder.
3. Install packages.
4. Start frontend.

Commands:

cd client
npm install
npm run dev

Frontend runs on:

http://localhost:5173

## Admin Login

Email: admin@arviedibles.com
Password: Admin@123

## Environment Variables

Create server/.env:

PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/arviweb
JWT_SECRET=arviweb_super_secret_key_change_later
ADMIN_EMAIL=admin@arviedibles.com
ADMIN_PASSWORD=Admin@123
CLIENT_URL=http://localhost:5173

Create client/.env:

VITE_API_URL=http://localhost:5001/api

## Final Status

The project is ready for local demonstration. For live deployment, MongoDB Atlas and cloud image storage such as Cloudinary are recommended.
