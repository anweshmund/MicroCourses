# MicroCourses - Mini LMS

A modern, responsive, and interactive website for a MicroCourses mini LMS project built with HTML, CSS, and Vanilla JavaScript.

## Features

### 🎨 Modern Design
- **Glassmorphism UI**: Beautiful glass-like cards with backdrop blur effects
- **Smooth Animations**: Hover effects, fade-ins, transitions, and micro-interactions
- **Responsive Design**: Mobile-friendly with collapsible hamburger menu
- **Gradient Backgrounds**: Soft gradients and modern color schemes

### 📚 Learning Management
- **Course Catalog**: Grid layout with course cards and hover animations
- **Course Details**: Expandable accordion-style lesson lists
- **Learning Interface**: Video player placeholder and collapsible transcript
- **Progress Tracking**: Animated progress bars with localStorage persistence

### 👥 User Roles
- **Learner**: Browse courses, track progress, enroll in courses
- **Creator**: Upload new courses with animated form fields
- **Admin**: Review and approve/reject pending courses

### 🔐 Authentication
- **Login/Register Modals**: Beautiful modal dialogs with glassmorphism design
- **User State Management**: Persistent login state with localStorage
- **Success Notifications**: Animated success popups for user actions

### 🎯 Interactive Features
- **Smooth Navigation**: Single-page application with hash routing
- **Enrollment System**: Enroll in courses with progress tracking
- **Admin Panel**: Table with approve/reject functionality
- **Mobile Navigation**: Responsive hamburger menu

## Tech Stack

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern CSS with custom properties, Grid, Flexbox, and animations
- **Vanilla JavaScript**: No frameworks, pure ES6+ JavaScript
- **Font Awesome**: Icons for enhanced UI
- **LocalStorage**: Client-side data persistence

## File Structure

```
client/
├── index.html          # Home page
├── style.css           # Complete CSS with glassmorphism design
├── script.js           # JavaScript functionality and routing
├── README.md           # Project documentation
└── pages/              # Separate page files
    ├── courses.html    # Courses listing page
    ├── course-detail.html # Individual course details
    ├── learning.html   # Learning interface
    ├── progress.html   # User progress tracking
    ├── creator.html    # Creator dashboard
    ├── admin.html      # Admin panel
    ├── login.html      # Dedicated login page
    ├── register.html   # Dedicated registration page
    └── navigation.js   # Navigation helper functions
```

## Getting Started

1. **Open the application**: Simply open `index.html` in a web browser
2. **Local Server** (recommended): Use a local HTTP server for full functionality
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js
   npx serve .
   
   # PHP
   php -S localhost:8000
   ```

## Usage

### Navigation
- **Home**: Animated hero section with call-to-action buttons
- **Courses**: Browse available courses with hover animations
- **Progress**: Track learning progress with animated progress bars
- **Creator Dashboard**: Upload new courses
- **Admin Panel**: Review and manage courses

### User Flow
1. **Browse Courses**: Click on "Courses" to see available courses
2. **Enroll**: Click "Enroll Now" on any course (requires login)
3. **Learn**: Access course details and start lessons
4. **Track Progress**: Monitor your learning progress
5. **Create Content**: Use Creator Dashboard to upload courses

### Authentication
- Click "Login" or "Register" in the navigation
- Fill out the modal forms
- User state is automatically saved and restored

## Features in Detail

### 🎨 Design System
- **Color Palette**: Primary (#667eea), Secondary (#764ba2), Accent (#f093fb)
- **Typography**: Inter font family for modern readability
- **Spacing**: Consistent spacing system with CSS custom properties
- **Shadows**: Layered shadow system for depth

### 🎭 Animations
- **Hero Text**: Staggered slide-in animations
- **Cards**: Hover effects with transform and shadow changes
- **Progress Bars**: Animated filling with shimmer effects
- **Modals**: Smooth fade-in and slide-up animations
- **Navigation**: Smooth transitions between pages

### 📱 Responsive Design
- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: 768px (tablet), 480px (mobile)
- **Grid System**: Responsive grid layouts
- **Navigation**: Collapsible hamburger menu on mobile

### 💾 Data Management
- **LocalStorage**: Persistent user data and progress
- **State Management**: Centralized app state
- **Mock API**: Simulated API calls with setTimeout
- **Data Persistence**: Automatic save/load functionality

## Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge
- **CSS Features**: Grid, Flexbox, Custom Properties, Backdrop Filter
- **JavaScript**: ES6+ features with fallbacks

## Performance

- **Optimized CSS**: Efficient selectors and minimal repaints
- **Smooth Animations**: Hardware-accelerated transforms
- **Lazy Loading**: Intersection Observer for scroll animations
- **Minimal Dependencies**: No external frameworks

## Customization

### Colors
Update CSS custom properties in `:root`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #f093fb;
}
```

### Content
Modify the `DUMMY_COURSES` array in `script.js` to add your own courses.

### Styling
All styles are contained in `style.css` with clear organization and comments.

## License

This project is open source and available under the MIT License.
