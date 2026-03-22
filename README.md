# ✅ Todo REST API

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Auth-black?style=flat&logo=jsonwebtokens)
![Swagger](https://img.shields.io/badge/Swagger-Docs-85EA2D?style=flat&logo=swagger&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)

A production-ready REST API for a Todo application built with Node.js, Express, MongoDB and JWT authentication. Includes full Swagger documentation.

## ✨ Features

- 🔐 **JWT Authentication** — register, login, protected routes
- ✅ **Full CRUD** — create, read, update, delete todos
- 🔁 **Toggle complete** — mark todos done/undone instantly
- 🔍 **Filter** by status (complete/incomplete) and priority
- 📖 **Swagger UI docs** — interactive API documentation
- 🛡️ **Secure** — passwords hashed with bcrypt, routes protected
- 🗃️ **MongoDB** — scalable NoSQL database with Mongoose ODM

## 📖 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login & get token |
| GET  | `/api/auth/me` | Get current user |

### Todos (all require Bearer token)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/todos` | Get all todos |
| GET    | `/api/todos?completed=true` | Filter by status |
| GET    | `/api/todos?priority=high` | Filter by priority |
| GET    | `/api/todos/:id` | Get single todo |
| POST   | `/api/todos` | Create todo |
| PUT    | `/api/todos/:id` | Update todo |
| PATCH  | `/api/todos/:id/toggle` | Toggle complete |
| DELETE | `/api/todos/:id` | Delete todo |

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/zoro1225/todo-api.git
cd todo-api
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
```bash
cp .env.example .env
```
Edit `.env` with your values:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
```

### 4. Run the server
```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

### 5. Open Swagger docs
Visit `http://localhost:5000/api/docs` to test all endpoints interactively!

## 🗂️ Project Structure

```
todo-api/
├── src/
│   ├── config/
│   │   ├── db.js          # MongoDB connection
│   │   └── swagger.js     # Swagger config
│   ├── middleware/
│   │   └── auth.js        # JWT middleware
│   ├── models/
│   │   ├── User.js        # User schema
│   │   └── Todo.js        # Todo schema
│   ├── routes/
│   │   ├── auth.js        # Auth routes
│   │   └── todos.js       # Todo routes
│   └── index.js           # Entry point
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🛠️ Built With

- **Node.js** + **Express** — server framework
- **MongoDB** + **Mongoose** — database & ODM
- **JWT** + **bcryptjs** — authentication & password hashing
- **Swagger** — interactive API documentation
- **dotenv** — environment variable management
- **CORS** — cross-origin resource sharing

## 📄 License

[MIT](LICENSE) © Shivam Bande
