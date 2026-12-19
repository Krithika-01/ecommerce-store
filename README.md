# 🛍️ E-Commerce Storefront

A responsive E-Commerce Storefront built using **React.js** and the **Fake Store API**. This application allows users to browse products, search and filter items, view product details, and manage their shopping cart.

## 🚀 Features

- **Product Listing:** Display products fetched from Fake Store API.
- **Product Details:** View product images, descriptions, prices and ratings.
- **Search:** Search products by title.
- **Category Filter:** Filter products based on categories.
- **Sorting:** Sort products by price (low to high and high to low).
- **Shopping Cart:** Add, remove, increase and decrease product quantities.
- **Cart Badge:** Display the live cart item count.
- **Cart Total:** Automatically calculate item totals and grand total.
- **Local Storage:** Preserve cart items after refreshing the page.
- **Responsive Design:** Compatible with mobile, tablet and desktop devices.
- **Error Handling:** Loading indicators and error messages.

## 🛠️ Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Context API
- Vite
- Fake Store API
- Git and GitHub
<img width="1920" height="1080" alt="Screenshot (1477)" src="https://github.com/user-attachments/assets/cb61c7a3-f47d-4297-a949-f9c69d0d1e29" />
<img width="1920" height="1080" alt="Screenshot (1478)" src="https://github.com/user-attachments/assets/50fe5b93-9ab7-40c1-8c1f-50aa20dd7ee3" />


## 🌐 API Integration

This project uses the free Fake Store API.

API URL: https://fakestoreapi.com

Endpoints:
- `/products` – Fetch all products.
- `/products/categories` – Fetch product categories.
- `/products/:id` – Fetch individual product details.

## 📂 Project Structure

```text
ecommerce-store/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── Loader.jsx
│   │   └── ErrorMessage.jsx
│   │
│   ├── context/
│   │   └── CartContext.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   └── NotFound.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/Krithika-01/ecommerce-store.git
```

2. Navigate to the project directory:

```bash
cd ecommerce-store
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal.

## 📸 Screenshots

Add screenshots of the application here:

- Home page
- Product details page
- Shopping cart
- Mobile responsive view

## 🚀 Deployment

Live Demo: To be added after deployment.

## 🤖 AI Usage

AI tools were used for project planning, code assistance, debugging and documentation. The project was reviewed and tested during development to understand the implementation of React components, hooks, routing and state management.

## 👩‍💻 Author

**Krithika A**

GitHub: https://github.com/Krithika-01

---

*Milestone Project 2 – E-Commerce Storefront (React)*
