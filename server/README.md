# MicroCourses Backend API

A comprehensive Node.js backend API for the MicroCourses Learning Management System (LMS) with role-based authentication, course management, and user progress tracking.

## Features

- **Role-Based Authentication**: Student and Admin roles with different permissions
- **Course Management**: Create, update, delete, and approve courses
- **User Management**: Registration, login, profile management
- **Progress Tracking**: Track student progress through courses
- **Review System**: Students can rate and review courses
- **File Upload**: Support for course images and materials
- **Search & Filtering**: Advanced course search and filtering
- **Security**: JWT authentication, rate limiting, input validation
- **MongoDB Integration**: Robust data persistence with Mongoose

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **multer** - File uploads
- **helmet** - Security headers
- **cors** - Cross-origin resource sharing

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd microcourses-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp config.env.example .env
   ```
   
   Edit the `.env` file with your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/microcourses
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=7d
   CLIENT_URL=http://localhost:3000
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```

5. **Run the application**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `POST /api/users/logout` - Logout user
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update user profile
- `PUT /api/users/change-password` - Change password

### Courses
- `GET /api/courses` - Get all active courses (with search/filter)
- `GET /api/courses/:id` - Get single course
- `POST /api/courses` - Create new course (authenticated)
- `PUT /api/courses/:id` - Update course (owner/admin)
- `DELETE /api/courses/:id` - Delete course (owner/admin)
- `POST /api/courses/:id/enroll` - Enroll in course
- `DELETE /api/courses/:id/enroll` - Unenroll from course
- `GET /api/courses/my-courses` - Get user's enrolled courses

### Reviews
- `POST /api/courses/:id/reviews` - Add course review

### Admin Only
- `GET /api/users` - Get all users
- `DELETE /api/users/:id` - Delete user
- `GET /api/courses/admin/pending` - Get pending courses
- `PUT /api/courses/:id/approve` - Approve course
- `PUT /api/courses/:id/reject` - Reject course

## Data Models

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (student/admin),
  avatar: String,
  enrolledCourses: [ObjectId],
  progress: [{
    course: ObjectId,
    completedLessons: [ObjectId],
    progressPercentage: Number,
    lastAccessed: Date
  }],
  isActive: Boolean,
  lastLogin: Date
}
```

### Course
```javascript
{
  title: String,
  description: String,
  instructor: String,
  duration: Number,
  level: String (Beginner/Intermediate/Advanced),
  image: String,
  lessons: [{
    title: String,
    description: String,
    duration: String,
    videoUrl: String,
    content: String,
    order: Number
  }],
  category: String,
  tags: [String],
  status: String (draft/pending/active/inactive),
  enrolledStudents: [ObjectId],
  rating: {
    average: Number,
    count: Number
  },
  reviews: [{
    user: ObjectId,
    rating: Number,
    comment: String,
    createdAt: Date
  }],
  createdBy: ObjectId,
  approvedBy: ObjectId,
  approvedAt: Date
}
```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Role-Based Access Control

### Student Role
- Can enroll in courses
- Can view course content
- Can add reviews
- Can track progress
- Cannot create/approve courses

### Admin Role
- All student permissions
- Can create courses (auto-approved)
- Can approve/reject pending courses
- Can manage users
- Can view all course analytics

## Error Handling

The API returns consistent error responses:

```javascript
{
  "success": false,
  "message": "Error description",
  "errors": [] // For validation errors
}
```

## Rate Limiting

- 100 requests per 15 minutes per IP address
- Configurable via environment variables

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- CORS protection
- Security headers with Helmet
- Rate limiting
- SQL injection protection (MongoDB)

## Development

### Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests

### File Structure
```
server/
├── config/
│   └── database.js
├── controllers/
│   ├── userController.js
│   └── courseController.js
├── middleware/
│   ├── auth.js
│   └── validation.js
├── models/
│   ├── User.js
│   └── Course.js
├── routes/
│   ├── userRoutes.js
│   └── courseRoutes.js
├── uploads/
├── server.js
├── package.json
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support, email support@microcourses.com or create an issue in the repository.
