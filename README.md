# Student Dashboard - Full-Stack Application

A complete full-stack Student Dashboard application built with React (Vite) and Node.js + Express + Mongoose. Features real-time updates via WebSocket (Socket.IO), CRUD operations, input validation, and comprehensive error handling.

## Tech Stack

### Frontend
- React 18+ (Vite)
- React Router v6
- React Hooks & Context API
- Axios for HTTP requests
- Socket.IO Client for real-time updates
- Tailwind CSS for styling
- Jest + React Testing Library for testing

### Backend
- Node.js + Express
- Mongoose (MongoDB)
- Socket.IO for WebSocket support
- dotenv for environment variables
- Supertest + Jest for API testing

## Project Structure

```
Student-Manager/
├── backend/
│   ├── package.json
│   └── src/
│       ├── index.js                 # Server entry point
│       ├── config/
│       │   └── db.js                # MongoDB connection
│       ├── models/
│       │   └── Student.js           # Mongoose Student model
│       ├── routes/
│       │   └── students.js          # Student routes
│       ├── controllers/
│       │   └── studentsController.js # Student controllers
│       ├── seed.js                  # Database seed script
│       └── __tests__/
│           └── students.test.js     # API tests
│   └── .env.example                 # Environment variables example
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── jest.config.js
│   ├── babel.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx                 # React entry point
│       ├── App.jsx                  # Main app component with routing
│       ├── styles.css               # Tailwind imports
│       ├── context/
│       │   └── StudentsContext.jsx  # Global state management
│       ├── api/
│       │   └── api.js               # Axios API configuration
│       ├── pages/
│       │   ├── StudentList.jsx      # List all students
│       │   ├── StudentView.jsx      # View single student
│       │   └── __tests__/
│       │       └── StudentList.test.jsx
│       └── components/
│           └── StudentForm.jsx      # Create/Edit student form
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## Setup Instructions

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
# On Windows (PowerShell):
Copy-Item .env.example .env

# On Linux/Mac:
cp .env.example .env

# Edit .env file with your MongoDB connection string
# Example:
# MONGODB_URI=mongodb://localhost:27017/student-manager
# PORT=5000
# FRONTEND_URL=http://localhost:5173
```

### 2. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install
```

### 3. Database Setup

Make sure MongoDB is running:

```bash
# If using local MongoDB, start the service
# Windows: MongoDB should start automatically as a service
# Linux/Mac: sudo systemctl start mongod
# Or use: mongod
```

### 4. Seed Database (Optional)

```bash
# From backend directory
cd backend
npm run seed
```

This will populate the database with 5 sample students.

## Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:5173`

### Production Mode

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## Environment Variables

### Backend (.env)

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/student-manager

# Server Port
PORT=5000

# Frontend URL (for CORS and Socket.IO)
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)

Create a `.env` file in the frontend directory (optional):

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## API Endpoints

### Students API

- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Health Check

- `GET /api/health` - Server health check

## Student Model

```javascript
{
  firstName: String (required, max 50 chars),
  lastName: String (required, max 50 chars),
  email: String (required, unique, validated),
  classLevel: String (required, enum: ['Freshman', 'Sophomore', 'Junior', 'Senior']),
  enrollmentDate: Date (required, default: now),
  grades: [{
    subject: String (required),
    score: Number (required, 0-100)
  }],
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## Real-Time Updates

The application uses Socket.IO for real-time updates. When a student is created, updated, or deleted:

1. The change is saved to the database
2. A Socket.IO event is emitted to all connected clients
3. All clients automatically update their UI without page refresh

Events:
- `student:created` - Emitted when a new student is created
- `student:updated` - Emitted when a student is updated
- `student:deleted` - Emitted when a student is deleted

## Testing

### Backend Tests

```bash
cd backend
npm test
```

Tests are located in `backend/src/__tests__/students.test.js`

### Frontend Tests

```bash
cd frontend
npm test
```

Tests are located in `frontend/src/pages/__tests__/StudentList.test.jsx`

## Features

✅ **CRUD Operations** - Create, Read, Update, Delete students
✅ **Real-Time Updates** - WebSocket integration with Socket.IO
✅ **Input Validation** - Frontend and backend validation
✅ **Error Handling** - Comprehensive error handling throughout
✅ **Responsive Design** - Tailwind CSS for modern, responsive UI
✅ **Testing** - Unit tests for backend API and frontend components
✅ **RESTful API** - Clean REST API design
✅ **MongoDB Integration** - Mongoose ODM with proper schema validation

## Troubleshooting

### MongoDB Connection Issues

- Ensure MongoDB is running: `mongosh` or check MongoDB service status
- Verify connection string in `.env` file
- For MongoDB Atlas, use connection string format: `mongodb+srv://username:password@cluster.mongodb.net/student-manager`

### Port Already in Use

- Change `PORT` in backend `.env` file
- Update `FRONTEND_URL` accordingly
- Update frontend proxy in `vite.config.js` if needed

### CORS Issues

- Ensure `FRONTEND_URL` in backend `.env` matches your frontend URL
- Check that both servers are running

### Socket.IO Connection Issues

- Verify `VITE_SOCKET_URL` in frontend `.env` matches backend URL
- Check browser console for connection errors
- Ensure both servers are running

## License

ISC

## Author

Student Dashboard Application

