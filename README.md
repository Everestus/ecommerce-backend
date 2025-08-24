🛒 E-commerce Backend

This is a backend API for an E-commerce Platform built with Node.js, Express, MongoDB, and Stripe.
It supports user authentication, product management, cart, orders, payments, and admin actions.

🚀 Features

User Authentication (Register/Login with JWT & cookies)

Product Catalog with categories & image uploads

Shopping Cart (Add, remove, clear items)

Orders (create, pay, track delivery status)

Stripe Payments (secure checkout flow)

Admin Dashboard APIs:

Manage products

View all orders

Update order statuses

Cron Jobs (scheduled background tasks — e.g., cleaning old carts/orders)

🛠️ Tech Stack

Backend Framework: Node.js + Express

Database: MongoDB (Mongoose ORM)

Authentication: JWT + Cookies

Payments: Stripe

File Uploads: Multer

Logger: Morgan

Scheduler: node-cron

📦 Installation & Setup
1️⃣ Clone Repo
git clone https://github.com/Everestus/ecommerce-backend.git
cd ecommerce-backend

2️⃣ Install Dependencies
npm install

3️⃣ Configure Environment Variables

Create a .env file in the project root:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key


⚠️ Never commit .env — it’s in .gitignore.

4️⃣ Run the Server
npm run dev


Server runs at 👉 http://localhost:5000

📡 API Endpoints
🔑 Auth

POST /api/auth/register → Register a user

POST /api/auth/login → Login & get token

📦 Products

GET /api/products → List products

POST /api/products (admin) → Create product

🛒 Cart

POST /api/cart → Add item

GET /api/cart → Get user cart

DELETE /api/cart/:productId → Remove item

DELETE /api/cart/clear → Clear cart

📦 Orders

POST /api/orders → Create order

GET /api/orders/:id → Get order by ID

GET /api/orders/myorders → Get user orders

PUT /api/orders/:id/pay → Mark as paid

PUT /api/orders/:id/deliver (admin) → Mark as delivered

GET /api/orders (admin) → Get all orders

💳 Payments

POST /api/payments/create-payment-intent → Create Stripe payment intent

👨‍💻 Admin Access

Set role: "admin" in the User model to grant admin privileges.

📌 Roadmap

✅ Backend APIs

✅ Stripe integration

✅ Cron jobs

🔲 Email notifications (optional)

🔲 Password reset flow (optional)

📄 License

MIT © 2025 Everestus
