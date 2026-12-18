# ShopEase – E-Commerce Storefront

A responsive React e-commerce storefront using the free [Fake Store API](https://fakestoreapi.com/).

## Features
- Product listing fetched from the Fake Store API
- Loading and error states
- Product details with dynamic routes
- Search by product title
- Category filtering
- Sort by price (low to high / high to low)
- Shopping cart with increase, decrease and remove actions
- Cart item count and calculated totals
- Cart persistence using localStorage
- Empty cart state and 404 page
- Responsive layout for mobile, tablet and desktop

## Tech stack
- React with functional components and hooks
- Vite
- React Router
- Context API
- Plain CSS
- Fake Store API

## Setup
1. Install [Node.js](https://nodejs.org/).
2. Open this project folder in VS Code.
3. Run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Build
```bash
npm run build
npm run preview
```

## API endpoints used
- `https://fakestoreapi.com/products`
- `https://fakestoreapi.com/products/categories`
- `https://fakestoreapi.com/products/:id`

## AI usage note
AI assistance was used for project planning, code drafting, debugging guidance and documentation. The learner should review and understand each component, hook, route and cart calculation before submission.

## Before submission
- Add your own mobile and desktop screenshots to this README.
- Push the project to a public GitHub repository.
- Make at least 12 meaningful commits as you develop and test the project.
- Deploy the production build to Vercel or Netlify and add the live URL here.
- Confirm the final project and API work in your own environment.
