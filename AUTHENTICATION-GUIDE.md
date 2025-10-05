# MicroCourses LMS - Authentication Setup

## 🔐 **Real Database Authentication**

The system now uses **MongoDB** for authentication instead of dummy data. Users must be registered in the database to login.

## 🚀 **Quick Start**

### **1. Start MongoDB**
Make sure MongoDB is running on your system:
- **Windows**: Start MongoDB Compass or run `mongod`
- **Mac/Linux**: Run `mongod`

### **2. Setup Database & Test Users**
```bash
# Run the setup script
cd server
node setup-database.js
```

This creates test users:
- **Admin**: `admin@microcourses.com` / `admin123`
- **Student**: `akasharya@example.com` / `student123`
- **Student**: `student@microcourses.com` / `test123`

### **3. Start Server**
```bash
# Install dependencies (first time only)
npm install

# Start the server
node server.js
```

Or use the batch file:
```bash
start-server.bat
```

## 🎯 **Role-Based Access Control**

### **Student Role**
- ✅ Can see: **Learner** section (Courses, My Progress)
- ✅ Can see: **Auth** section (Login/Logout)
- ❌ **Hidden**: Creator Dashboard
- ❌ **Hidden**: Admin Panel

### **Admin Role**
- ✅ Can see: **Creator** section (Creator Dashboard)
- ✅ Can see: **Admin** section (Admin Panel)
- ✅ Can see: **Auth** section (Login/Logout)
- ❌ **Hidden**: Learner section (Courses, My Progress)

## 🔧 **API Endpoints**

### **Authentication**
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### **Example Login Request**
```javascript
fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'akasharya@example.com',
    password: 'student123',
    role: 'student'
  })
})
```

## 🛡️ **Security Features**

1. **Password Hashing**: Uses bcrypt with salt rounds
2. **JWT Tokens**: Secure authentication tokens
3. **Role Validation**: Server-side role checking
4. **Input Validation**: Express-validator for data validation
5. **Rate Limiting**: Prevents brute force attacks

## 🐛 **Troubleshooting**

### **"Network error. Please check if the server is running."**
- Make sure MongoDB is running
- Make sure the server is running on port 5000
- Check if the user exists in the database

### **"Invalid credentials"**
- Check email/password combination
- Verify the role matches the user's role in database
- Make sure the user is registered

### **"User already exists"**
- Use a different email address
- Or login with existing credentials

## 📝 **Database Schema**

### **User Model**
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'student' | 'admin',
  enrolledCourses: [ObjectId],
  progress: [Object],
  createdAt: Date,
  updatedAt: Date
}
```

## 🔄 **Migration from Dummy Data**

The system now requires:
1. **Real user registration** in MongoDB
2. **Valid credentials** from database
3. **Role-based access** enforced server-side

No more dummy logins - everything is authenticated through the database! 🎉
