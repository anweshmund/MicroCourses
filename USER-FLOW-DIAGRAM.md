# 🔄 MicroCourses LMS - User Flow Diagram

## 📊 **System Architecture**

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Web Browser   │    │  Node.js Server │    │   MongoDB       │
│   (Frontend)    │◄──►│   (Backend)     │◄──►│   (Database)    │
│                 │    │                 │    │                 │
│ • HTML/CSS/JS   │    │ • Express.js    │    │ • Users         │
│ • Pages         │    │ • Auth Routes   │    │ • Courses       │
│ • Animations    │    │ • JWT Tokens    │    │ • Progress      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🎯 **User Journey Flow**

### **1. Initial Setup**
```
Start MongoDB → Run start-simple.bat → Open client/index.html
```

### **2. Student Journey**
```
Home Page → Login (Student) → Courses Page → Enroll → Track Progress → Logout
```

### **3. Admin Journey**
```
Home Page → Login (Admin) → Creator Dashboard → Upload Course → Admin Panel → Review → Logout
```

## 🔐 **Authentication Flow**

```
User Input → Server Validation → Database Check → JWT Token → Role-Based Redirect
```

### **Detailed Steps:**
1. **User enters** email, password, role
2. **Server validates** input format
3. **Database checks** user exists and role matches
4. **Password verification** with bcrypt
5. **JWT token** generated if valid
6. **Frontend stores** token and user data
7. **Role-based navigation** applied
8. **Redirect** to appropriate page

## 🎨 **Page Access Matrix**

| Page | Student | Admin | Guest |
|------|---------|-------|-------|
| Home | ✅ | ✅ | ✅ |
| Login | ✅ | ✅ | ✅ |
| Register | ✅ | ✅ | ✅ |
| Courses | ✅ | ❌ | ❌ |
| Progress | ✅ | ❌ | ❌ |
| Creator | ❌ | ✅ | ❌ |
| Admin Panel | ❌ | ✅ | ❌ |

## 🔄 **State Management**

```
AppState = {
  isLoggedIn: boolean,
  currentUser: { name, email, role },
  authToken: string,
  enrolledCourses: Set,
  userProgress: Object
}
```

## 📱 **Responsive Design**

```
Desktop (1200px+) → Tablet (768px-1199px) → Mobile (<768px)
```

## 🎭 **Role-Based UI Changes**

### **Student View:**
- ✅ Learner section visible
- ❌ Creator section hidden
- ❌ Admin section hidden
- ✅ Auth section visible

### **Admin View:**
- ❌ Learner section hidden
- ✅ Creator section visible
- ✅ Admin section visible
- ✅ Auth section visible

## 🚀 **Performance Features**

- **Lazy Loading**: Pages load on demand
- **Caching**: User data stored in localStorage
- **Animations**: Smooth transitions and hover effects
- **Responsive**: Works on all device sizes
- **Glassmorphism**: Modern blur effects

## 🔧 **Error Handling**

```
Network Error → Check server status
Invalid Credentials → Verify email/password/role
User Exists → Use different email or login
Role Mismatch → Select correct role
```

## 📊 **Data Flow**

```
Frontend Form → API Request → Server Validation → Database Query → Response → UI Update
```

## 🎯 **Key Success Points**

1. **MongoDB Running** ✅
2. **Server Started** ✅
3. **Database Connected** ✅
4. **Test Users Created** ✅
5. **Login Working** ✅
6. **Role-Based Access** ✅
7. **UI Responsive** ✅
8. **Animations Smooth** ✅

---

**🎉 This diagram shows the complete flow from setup to usage!**
