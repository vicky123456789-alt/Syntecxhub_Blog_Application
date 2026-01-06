# MERN Blog Application

A full-stack **Blog Application** built using the **MERN stack (MongoDB, Express, React, Node.js)**.  
Users can register, log in, create blog posts, view all posts, view individual posts, and edit or delete their own posts using JWT-based authentication.

---

## 🚀 Features

- User authentication (Register & Login) using JWT
- Create, read, update, and delete blog posts
- Owner-only edit and delete permissions
- Public home page listing all posts
- Individual post details page
- RESTful API design
- MongoDB Atlas integration
- Clean and minimal UI

---

## 🛠 Tech Stack

### Frontend
- React
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

---

## 📂 Project Structure

blog-app/
├── backend/
│ ├── models/
│ │ ├── User.js
│ │ └── Post.js
│ ├── routes/
│ │ ├── auth.js
│ │ └── posts.js
│ ├── middleware/
│ │ └── authMiddleware.js
│ ├── .env
│ ├── server.js
│ └── package.json
│
└── frontend/
├── src/
│ ├── pages/
│ │ ├── Home.jsx
│ │ ├── Login.jsx
│ │ ├── Register.jsx
│ │ ├── CreatePost.jsx
│ │ ├── EditPost.jsx
│ │ └── PostDetails.jsx
│ ├── services/
│ │ └── api.js
│ └── App.js
└── package.json

yaml
Copy code

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd blog-app
2️⃣ Backend Setup
bash
Copy code
cd backend
npm install
Create a .env file:

ini
Copy code
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
Start backend:

bash
Copy code
npm run dev
3️⃣ Frontend Setup
bash
Copy code
cd ../frontend
npm install
npm start
Frontend runs on:

arduino
Copy code
http://localhost:3000
Backend runs on:

arduino
Copy code
http://localhost:5000
🧪 API Endpoints
Auth
POST /api/auth/register

POST /api/auth/login

Posts
GET /api/posts

GET /api/posts/:id

POST /api/posts (protected)

PUT /api/posts/:id (protected, owner only)

DELETE /api/posts/:id (protected, owner only)

✅ Usage
Register a new user

Login to receive JWT token

Create blog posts

View all posts on home page

Edit or delete your own posts

📌 Notes
Only the creator of a post can edit or delete it

Authentication token is stored in localStorage

This project is built for academic purposes

👨‍💻 Author
VIGNESH V

📄 License
This project is licensed for educational use only.








