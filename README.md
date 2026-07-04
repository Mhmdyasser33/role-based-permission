# Role-Based Permission API

A RESTful API built with Node.js, Express, and MongoDB that implements role-based access control (RBAC).

## Features

- User registration and authentication
- JWT token-based authentication
- Role-based authorization (admin, manager, user)
- Secure password hashing with bcryptjs
- MongoDB for data storage

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JSON Web Tokens (JWT)
- **Password Security**: bcryptjs
- **Development**: Nodemon

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)

### Step 1: Clone or Download the Project

```bash
cd "f:\node js projects\role based permission"
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
PORT=5000
CONNECTION_STRING=mongodb://localhost:27017/role-based-permission
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=7d
```

- `PORT`: Port number for the server (default: 5000)
- `CONNECTION_STRING`: MongoDB connection string (local or Atlas)
- `JWT_SECRET`: Secret key for signing JWT tokens (use a strong secret in production)
- `JWT_EXPIRES_IN`: Token expiration time (e.g., 7d, 24h, 60m)

### Step 4: Start MongoDB Server

Make sure your MongoDB server is running locally, or use a MongoDB Atlas connection string in `.env`.

### Step 5: Run the Application

**Development mode** (with nodemon for auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will start on http://localhost:5000

## API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint       | Description          |
|--------|----------------|----------------------|
| POST   | `/register`    | Register a new user  |
| POST   | `/login`       | User login           |

#### Register a New User

- **Endpoint**: `POST /api/auth/register`
- **Request Body**:
  ```json
  {
    "username": "john_doe",
    "password": "password123",
    "role": "user"  // optional, defaults to "user"
  }
  ```

#### User Login

- **Endpoint**: `POST /api/auth/login`
- **Request Body**:
  ```json
  {
    "username": "john_doe",
    "password": "password123"
  }
  ```
- **Response**:
  ```json
  {
    "message": "User login successfully",
    "token": "jwt_token_here",
    "user": {
      "id": "user_id",
      "username": "john_doe",
      "role": "user"
    }
  }
  ```

### User Routes (`/api/user`)

These routes require a valid JWT token in the Authorization header.

| Method | Endpoint       | Required Role(s) | Description          |
|--------|----------------|------------------|----------------------|
| GET    | `/admin`       | admin            | Admin-only route     |
| GET    | `/manager`     | admin, manager   | Manager route        |
| GET    | `/user`        | admin, manager, user | User route      |

#### Using Protected Routes

To access protected routes, include the JWT token in the request headers:

```
Authorization: Bearer <your_jwt_token>
```

## Project Structure

```
role-based-permission/
├── src/
│   ├── config/
│   │   └── db.js               # Database connection
│   ├── controllers/
│   │   ├── authController.js   # Auth logic
│   │   └── userController.js   # User role endpoints
│   ├── middlewares/
│   │   ├── authMiddleware.js   # JWT verification
│   │   └── roleMiddleware.js   # Role authorization
│   ├── models/
│   │   └── userModel.js        # User schema
│   ├── routes/
│   │   ├── authRoute.js        # Auth routes
│   │   └── userRoute.js        # User routes
│   ├── service/
│   │   └── authService.js      # Business logic for auth
│   └── index.js                # Entry point
├── .env                        # Environment variables
├── package.json
└── README.md
```

## User Roles

- **admin**: Full access to all routes
- **manager**: Access to manager and user routes
- **user**: Only access to user routes

## License

ISC
