# 🚀 MicroCourses LMS - Complete Usage Guide

## 📋 **Prerequisites**

Before you start, make sure you have:
- ✅ **MongoDB** installed and running
- ✅ **Node.js** installed (version 14 or higher)
- ✅ **Web browser** (Chrome, Firefox, Edge, etc.)

## 🎯 **Quick Start (3 Steps)**

### **Step 1: Start MongoDB**
Choose one of these options:

**Option A: MongoDB Compass (Recommended)**
- Download and install MongoDB Compass
- Open MongoDB Compass
- Connect to `mongodb://localhost:27017`

**Option B: Command Line**
- Open Command Prompt/PowerShell
- Run: `mongod`

### **Step 2: Setup Database & Start Server**
```bash
# Double-click this file:
start-simple.bat
```

**OR manually:**
```bash
cd server
node simple-setup.js
node test-server.js
```

### **Step 3: Open the Application**
- Open `client/index.html` in your web browser
- You should see the MicroCourses homepage

## 🔐 **Authentication & Login**

### **Test Credentials**
The system comes with pre-created test users:

| Role | Email | Password | Access |
|------|-------|----------|--------|
| **Admin** | `admin@microcourses.com` | `admin123` | Creator Dashboard, Admin Panel |
| **Student** | `akasharya@example.com` | `student123` | Courses, My Progress |

### **How to Login**
1. **Click** "Login" in the navigation bar
2. **Enter** email and password
3. **Select** role (Student or Admin)
4. **Click** "Sign In"
5. **Wait** for redirect to appropriate page

### **Role-Based Access**
- **Students** see: Learner section (Courses, My Progress)
- **Admins** see: Creator Dashboard, Admin Panel
- **Hidden sections** are automatically hidden based on role

## 🎓 **Student Features**

### **Available Pages**
- **Home** (`index.html`) - Landing page with course overview
- **Courses** (`pages/courses.html`) - Browse and enroll in courses
- **My Progress** (`pages/progress.html`) - Track learning progress

### **Student Workflow**
1. **Login** as student
2. **Browse courses** on Courses page
3. **Enroll** in courses you're interested in
4. **Track progress** on My Progress page
5. **Logout** when done

## 👨‍💼 **Admin Features**

### **Available Pages**
- **Creator Dashboard** (`pages/creator.html`) - Upload new courses
- **Admin Panel** (`pages/admin.html`) - Review and manage courses

### **Admin Workflow**
1. **Login** as admin
2. **Upload courses** via Creator Dashboard
3. **Review courses** in Admin Panel
4. **Approve/reject** course submissions
5. **Manage** the learning platform

## 🔧 **Troubleshooting**

### **"Network error. Please check if the server is running."**
**Solution:**
1. Make sure MongoDB is running
2. Check if server is running on port 5000
3. Restart the server: `start-simple.bat`

### **"Invalid credentials"**
**Solution:**
1. Use exact test credentials:
   - Student: `akasharya@example.com` / `student123`
   - Admin: `admin@microcourses.com` / `admin123`
2. Make sure role matches (Student/Admin)
3. Check if user exists in database

### **"User already exists" (Registration)**
**Solution:**
1. Use a different email address
2. Or login with existing credentials

### **Admin Panel not visible for students**
**Solution:**
1. This is correct behavior! ✅
2. Students should only see Learner section
3. Admins see Creator/Admin sections

## 📁 **File Structure**

```
hackathonn/
├── client/                 # Frontend files
│   ├── index.html         # Home page
│   ├── style.css          # All styling
│   ├── script.js          # All JavaScript
│   └── pages/             # Individual pages
│       ├── login.html     # Login page
│       ├── courses.html   # Courses listing
│       ├── admin.html     # Admin panel
│       └── ...
├── server/                # Backend files
│   ├── test-server.js     # Simple server
│   ├── simple-setup.js    # Database setup
│   ├── models/           # Database models
│   └── ...
└── start-simple.bat      # Easy startup script
```

## 🌐 **API Endpoints**

The server provides these endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Health check |
| `POST` | `/api/auth/login` | User login |
| `POST` | `/api/auth/register` | User registration |

### **Example API Usage**
```javascript
// Login request
fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'akasharya@example.com',
    password: 'student123',
    role: 'student'
  })
})
```

## 🎨 **Features Overview**

### **Design Features**
- ✅ **Glassmorphism** design with blur effects
- ✅ **Smooth animations** and transitions
- ✅ **Responsive design** for all devices
- ✅ **Modern UI** with hover effects

### **Functional Features**
- ✅ **Real database authentication**
- ✅ **Role-based access control**
- ✅ **Course enrollment system**
- ✅ **Progress tracking**
- ✅ **Admin course management**

## 🚀 **Development Tips**

### **Adding New Users**
1. **Register** via the web interface
2. **Or** add directly to MongoDB:
```javascript
// In MongoDB Compass or shell
db.users.insertOne({
  name: "New User",
  email: "user@example.com",
  password: "hashed_password",
  role: "student"
})
```

### **Modifying Courses**
- **Students**: Can enroll and view courses
- **Admins**: Can upload, edit, and manage courses
- **Database**: Courses stored in MongoDB

### **Customizing Styles**
- **Main file**: `client/style.css`
- **Features**: Glassmorphism, animations, responsive design
- **Colors**: CSS variables for easy theming

## 🎉 **Success Indicators**

You'll know everything is working when:
- ✅ **Server starts** without errors
- ✅ **Database connects** successfully
- ✅ **Login works** with test credentials
- ✅ **Role-based navigation** shows/hides correctly
- ✅ **Admin Panel hidden** for students
- ✅ **Student features** accessible for students

## 📞 **Need Help?**

If you encounter issues:
1. **Check MongoDB** is running
2. **Restart server** with `start-simple.bat`
3. **Use exact credentials** from the guide
4. **Check browser console** for errors
5. **Verify port 5000** is not blocked

---

**🎯 Ready to start? Run `start-simple.bat` and open `client/index.html`!**
