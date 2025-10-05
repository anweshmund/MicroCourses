// MicroCourses LMS - Main JavaScript File

// Global State Management
const AppState = {
    currentUser: null,
    currentPage: 'home',
    courses: [],
    userProgress: {},
    enrolledCourses: new Set(),
    isLoggedIn: false,
    authToken: null,
    navigationHistory: [],
    isLoading: false
};

// Navigation Manager
const NavigationManager = {
    // Track navigation history
    pushState: function(page, data = {}) {
        AppState.navigationHistory.push({ page, data, timestamp: Date.now() });
        if (AppState.navigationHistory.length > 10) {
            AppState.navigationHistory.shift();
        }
    },
    
    // Get previous page
    getPreviousPage: function() {
        return AppState.navigationHistory.length > 1 
            ? AppState.navigationHistory[AppState.navigationHistory.length - 2] 
            : null;
    },
    
    // Clear history
    clearHistory: function() {
        AppState.navigationHistory = [];
    }
};

// Dummy Data
const DUMMY_COURSES = [
    {
        id: 1,
        title: "JavaScript Fundamentals",
        description: "Master the basics of JavaScript programming with hands-on exercises and real-world projects.",
        duration: 120,
        difficulty: "beginner",
        instructor: "Sarah Johnson",
        lessons: [
            { id: 1, title: "Variables and Data Types", duration: 15, completed: false },
            { id: 2, title: "Functions and Scope", duration: 20, completed: false },
            { id: 3, title: "Objects and Arrays", duration: 25, completed: false },
            { id: 4, title: "DOM Manipulation", duration: 30, completed: false },
            { id: 5, title: "Event Handling", duration: 20, completed: false },
            { id: 6, title: "Async Programming", duration: 30, completed: false }
        ],
        thumbnail: "https://via.placeholder.com/400x200/667eea/ffffff?text=JavaScript+Fundamentals"
    },
    {
        id: 2,
        title: "React Development",
        description: "Build modern web applications with React. Learn hooks, state management, and best practices.",
        duration: 180,
        difficulty: "intermediate",
        instructor: "Mike Chen",
        lessons: [
            { id: 1, title: "React Components", duration: 25, completed: false },
            { id: 2, title: "Props and State", duration: 30, completed: false },
            { id: 3, title: "Hooks Deep Dive", duration: 35, completed: false },
            { id: 4, title: "Context API", duration: 25, completed: false },
            { id: 5, title: "Routing with React Router", duration: 30, completed: false },
            { id: 6, title: "Testing React Apps", duration: 35, completed: false }
        ],
        thumbnail: "https://via.placeholder.com/400x200/764ba2/ffffff?text=React+Development"
    },
    {
        id: 3,
        title: "Advanced CSS Techniques",
        description: "Master modern CSS with Grid, Flexbox, animations, and responsive design patterns.",
        duration: 150,
        difficulty: "intermediate",
        instructor: "Emily Rodriguez",
        lessons: [
            { id: 1, title: "CSS Grid Layout", duration: 30, completed: false },
            { id: 2, title: "Flexbox Mastery", duration: 25, completed: false },
            { id: 3, title: "CSS Animations", duration: 35, completed: false },
            { id: 4, title: "Responsive Design", duration: 30, completed: false },
            { id: 5, title: "CSS Custom Properties", duration: 20, completed: false },
            { id: 6, title: "Performance Optimization", duration: 30, completed: false }
        ],
        thumbnail: "https://via.placeholder.com/400x200/f093fb/ffffff?text=Advanced+CSS"
    },
    {
        id: 4,
        title: "Node.js Backend Development",
        description: "Build scalable server-side applications with Node.js, Express, and MongoDB.",
        duration: 240,
        difficulty: "advanced",
        instructor: "David Kim",
        lessons: [
            { id: 1, title: "Node.js Basics", duration: 30, completed: false },
            { id: 2, title: "Express Framework", duration: 40, completed: false },
            { id: 3, title: "Database Integration", duration: 45, completed: false },
            { id: 4, title: "Authentication & Security", duration: 50, completed: false },
            { id: 5, title: "API Design", duration: 40, completed: false },
            { id: 6, title: "Deployment & DevOps", duration: 35, completed: false }
        ],
        thumbnail: "https://via.placeholder.com/400x200/667eea/ffffff?text=Node.js+Backend"
    },
    {
        id: 5,
        title: "Python Data Science",
        description: "Analyze data and build machine learning models with Python, Pandas, and Scikit-learn.",
        duration: 200,
        difficulty: "intermediate",
        instructor: "Lisa Wang",
        lessons: [
            { id: 1, title: "Python Basics for Data", duration: 25, completed: false },
            { id: 2, title: "Pandas Data Manipulation", duration: 40, completed: false },
            { id: 3, title: "Data Visualization", duration: 35, completed: false },
            { id: 4, title: "Statistical Analysis", duration: 30, completed: false },
            { id: 5, title: "Machine Learning Intro", duration: 40, completed: false },
            { id: 6, title: "Model Evaluation", duration: 30, completed: false }
        ],
        thumbnail: "https://via.placeholder.com/400x200/764ba2/ffffff?text=Python+Data+Science"
    },
    {
        id: 6,
        title: "UI/UX Design Principles",
        description: "Create beautiful and user-friendly interfaces with modern design principles and tools.",
        duration: 160,
        difficulty: "beginner",
        instructor: "Alex Thompson",
        lessons: [
            { id: 1, title: "Design Thinking", duration: 25, completed: false },
            { id: 2, title: "Color Theory", duration: 20, completed: false },
            { id: 3, title: "Typography", duration: 25, completed: false },
            { id: 4, title: "Layout & Composition", duration: 30, completed: false },
            { id: 5, title: "User Research", duration: 25, completed: false },
            { id: 6, title: "Prototyping", duration: 35, completed: false }
        ],
        thumbnail: "https://via.placeholder.com/400x200/f093fb/ffffff?text=UI+UX+Design"
    }
];

const PENDING_COURSES = [
    {
        id: 7,
        title: "Blockchain Development",
        description: "Learn to build decentralized applications with Ethereum and Solidity.",
        duration: 300,
        difficulty: "advanced",
        instructor: "John Smith",
        status: "pending"
    },
    {
        id: 8,
        title: "Mobile App Development",
        description: "Create cross-platform mobile apps with React Native.",
        duration: 220,
        difficulty: "intermediate",
        instructor: "Maria Garcia",
        status: "pending"
    }
];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    
    // Load user data from real auth system
    loadUserDataFromAuth();
    
    setupAboutPageAnimations();
    
    // Update login status on all pages with a small delay to ensure DOM is ready
    setTimeout(() => {
        updateLoginStatus();
        // Force show logout if user is logged in
        if (AppState.isLoggedIn && AppState.currentUser) {
            forceShowLogoutForStudent();
        }
    }, 100);
    
    // Only render current page if not on home page
    if (!window.location.pathname.includes('index.html') && window.location.pathname !== '/') {
        renderCurrentPage();
    }
});

// Initialize Application
function initializeApp() {
    AppState.courses = [...DUMMY_COURSES];
    // Skip routing setup for home page
    if (!window.location.pathname.includes('index.html') && window.location.pathname !== '/') {
        setupRouting();
    }
    animateHeroText();
}

// Setup Event Listeners
function setupEventListeners() {
    // Navigation toggle for mobile (only on mobile devices)
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Add hover effects for desktop navigation
    const navSections = document.querySelectorAll('.nav-section');
    navSections.forEach(section => {
        const navLinks = section.querySelector('.nav-links');
        if (navLinks) {
            // Add smooth hover effects
            section.addEventListener('mouseenter', function() {
                navLinks.style.opacity = '1';
                navLinks.style.visibility = 'visible';
                navLinks.style.transform = 'translateY(0)';
            });

            section.addEventListener('mouseleave', function() {
                navLinks.style.opacity = '0';
                navLinks.style.visibility = 'hidden';
                navLinks.style.transform = 'translateY(-10px)';
            });
        }
    });

    // Form submissions
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const courseUploadForm = document.getElementById('course-upload-form');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    if (courseUploadForm) {
        courseUploadForm.addEventListener('submit', handleCourseUpload);
    }

    // Transcript toggle
    const transcriptToggle = document.getElementById('transcript-toggle');
    const transcriptContent = document.getElementById('transcript-content');

    if (transcriptToggle && transcriptContent) {
        transcriptToggle.addEventListener('click', function() {
            transcriptContent.classList.toggle('active');
            const icon = transcriptToggle.querySelector('i');
            icon.classList.toggle('fa-chevron-down');
            icon.classList.toggle('fa-chevron-up');
        });
    }
}

// Routing System
function setupRouting() {
    // Handle browser back/forward
    window.addEventListener('popstate', function(event) {
        const path = window.location.hash.slice(1) || '/';
        navigateTo(path);
    });

    // Handle initial load
    const initialPath = window.location.hash.slice(1) || '/';
    navigateTo(initialPath);
}

function navigateTo(path) {
    // Update URL
    window.location.hash = path;
    
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show target page
    let targetPage;
    const pathParts = path.split('/');
    
    switch (pathParts[1]) {
        case 'courses':
            if (pathParts[2]) {
                targetPage = 'course-detail';
                showCourseDetail(parseInt(pathParts[2]));
            } else {
                targetPage = 'courses';
                renderCoursesPage();
            }
            break;
        case 'learn':
            targetPage = 'learning';
            showLearningPage(pathParts[2]);
            break;
        case 'progress':
            targetPage = 'progress';
            renderProgressPage();
            break;
        case 'creator':
            targetPage = 'creator';
            break;
        case 'admin':
            targetPage = 'admin';
            renderAdminPage();
            break;
        default:
            targetPage = 'home';
            break;
    }
    
    const page = document.getElementById(targetPage);
    if (page) {
        page.classList.add('active');
        AppState.currentPage = targetPage;
        
        // Add fade-in animation
        page.style.animation = 'fadeIn 0.5s ease-in-out';
        setTimeout(() => {
            page.style.animation = '';
        }, 500);
    }
}

// Hero Animation
function animateHeroText() {
    const animatedTexts = document.querySelectorAll('.animated-text');
    animatedTexts.forEach((text, index) => {
        text.style.animationDelay = `${index * 0.2}s`;
    });
}

// Courses Page
function renderCoursesPage() {
    const coursesGrid = document.getElementById('courses-grid');
    if (!coursesGrid) return;

    coursesGrid.innerHTML = '';
    
    AppState.courses.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);
    });

    // Add fade-in animation to cards
    const cards = coursesGrid.querySelectorAll('.course-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.innerHTML = `
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <div class="course-meta">
            <span class="course-duration">
                <i class="fas fa-clock"></i>
                ${course.duration} min
            </span>
            <span class="course-difficulty difficulty-${course.difficulty}">
                ${course.difficulty}
            </span>
        </div>
        <div class="course-instructor">
            <i class="fas fa-user"></i>
            ${course.instructor}
        </div>
        <div class="course-actions">
            <button class="btn btn-secondary" onclick="navigateToCourseDetail(${course.id})">
                <i class="fas fa-info-circle"></i>
                View Details
            </button>
            <button class="btn btn-primary enroll-btn" onclick="enrollInCourse(${course.id})">
                <i class="fas fa-play"></i>
                ${AppState.enrolledCourses.has(course.id) ? 'Continue Learning' : 'Enroll Now'}
            </button>
        </div>
    `;
    return card;
}

// Course Detail Page
function showCourseDetail(courseId) {
    const course = AppState.courses.find(c => c.id === courseId);
    if (!course) return;

    const courseInfo = document.getElementById('course-info');
    const lessonsAccordion = document.getElementById('lessons-accordion');

    if (courseInfo) {
        courseInfo.innerHTML = `
            <h2>${course.title}</h2>
            <p>${course.description}</p>
            <div class="course-meta">
                <span><i class="fas fa-clock"></i> ${course.duration} minutes</span>
                <span><i class="fas fa-user"></i> ${course.instructor}</span>
                <span class="course-difficulty difficulty-${course.difficulty}">${course.difficulty}</span>
            </div>
            <button class="btn btn-primary" onclick="enrollInCourse(${course.id})">
                <i class="fas fa-play"></i>
                ${AppState.enrolledCourses.has(course.id) ? 'Continue Learning' : 'Enroll Now'}
            </button>
        `;
    }

    if (lessonsAccordion) {
        lessonsAccordion.innerHTML = '';
        course.lessons.forEach((lesson, index) => {
            const lessonItem = document.createElement('div');
            lessonItem.className = 'lesson-item';
            lessonItem.innerHTML = `
                <div class="lesson-header" onclick="toggleLesson(${index})">
                    <div>
                        <h4>${lesson.title}</h4>
                        <span class="lesson-duration">${lesson.duration} min</span>
                    </div>
                    <i class="fas fa-chevron-down"></i>
                </div>
                <div class="lesson-content">
                    <div class="lesson-details">
                        <p>Lesson content and description would go here.</p>
                        <button class="btn btn-primary" onclick="startLesson(${course.id}, ${lesson.id})">
                            <i class="fas fa-play"></i>
                            Start Lesson
                        </button>
                    </div>
                </div>
            `;
            lessonsAccordion.appendChild(lessonItem);
        });
    }
}

// Learning Page
function showLearningPage(lessonId) {
    const lessonTitle = document.getElementById('lesson-title');
    if (lessonTitle) {
        lessonTitle.textContent = `Lesson ${lessonId}`;
    }
}

// Progress Page
function renderProgressPage() {
    const progressContainer = document.getElementById('progress-container');
    if (!progressContainer) return;

    progressContainer.innerHTML = '';

    if (AppState.enrolledCourses.size === 0) {
        progressContainer.innerHTML = `
            <div class="card text-center">
                <h3>No Enrolled Courses</h3>
                <p>Start your learning journey by enrolling in a course!</p>
                <a href="courses.html" class="btn btn-primary">
                    Browse Courses
                </a>
            </div>
        `;
        return;
    }

    AppState.enrolledCourses.forEach(courseId => {
        const course = AppState.courses.find(c => c.id === courseId);
        if (!course) return;

        const progress = calculateCourseProgress(courseId);
        const progressCard = createProgressCard(course, progress);
        progressContainer.appendChild(progressCard);
    });
}

function createProgressCard(course, progress) {
    const card = document.createElement('div');
    card.className = 'progress-card';
    card.innerHTML = `
        <div class="progress-header">
            <h3>${course.title}</h3>
            <span class="progress-percentage">${progress}%</span>
        </div>
        <div class="progress-bar">
            <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
        <div class="progress-details">
            <span>${course.lessons.filter(l => l.completed).length} of ${course.lessons.length} lessons completed</span>
            <a href="course-detail.html?id=${course.id}" class="btn btn-primary">
                Continue Learning
            </a>
        </div>
    `;
    return card;
}

// Admin Page
function renderAdminPage() {
    const tableBody = document.getElementById('admin-table-body');
    if (!tableBody) return;

    tableBody.innerHTML = '';
    
    PENDING_COURSES.forEach(course => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${course.title}</td>
            <td>${course.instructor}</td>
            <td>${course.duration} min</td>
            <td><span class="course-difficulty difficulty-${course.difficulty}">${course.difficulty}</span></td>
            <td>
                <button class="btn btn-primary" onclick="approveCourse(${course.id})">
                    <i class="fas fa-check"></i>
                    Approve
                </button>
                <button class="btn btn-secondary" onclick="rejectCourse(${course.id})">
                    <i class="fas fa-times"></i>
                    Reject
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Enhanced Course Management
function enrollInCourse(courseId) {
    if (!AppState.isLoggedIn) {
        openModal('loginModal');
        return;
    }

    // Add loading state to the button
    const button = event.target;
    const removeLoading = addLoadingState(button, 'Enrolling...');
    
    simulateAPICall(() => {
        AppState.enrolledCourses.add(courseId);
        saveUserData();
        
        removeLoading();
        showSuccessModal('Enrolled Successfully!', 'You have been enrolled in the course. Start learning now!');
        
        // Update UI
        setTimeout(() => {
            renderCurrentPage();
        }, 2000);
    }, 1500, 'Enrolling you in the course...');
}

function startLesson(courseId, lessonId) {
    window.location.href = `pages/learning.html?lesson=${courseId}-${lessonId}`;
}

function toggleLesson(index) {
    const lessonItems = document.querySelectorAll('.lesson-item');
    const targetItem = lessonItems[index];
    const content = targetItem.querySelector('.lesson-content');
    const icon = targetItem.querySelector('.lesson-header i');
    
    content.classList.toggle('active');
    icon.classList.toggle('fa-chevron-down');
    icon.classList.toggle('fa-chevron-up');
}

// Progress Calculation
function calculateCourseProgress(courseId) {
    const course = AppState.courses.find(c => c.id === courseId);
    if (!course) return 0;
    
    const completedLessons = course.lessons.filter(lesson => lesson.completed).length;
    return Math.round((completedLessons / course.lessons.length) * 100);
}

// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Enhanced Authentication with Real Database
async function authenticateUser(email, password, role) {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email,
                password,
                role
            })
        });

        const data = await response.json();

        if (response.ok) {
            return {
                success: true,
                user: data.user,
                token: data.token
            };
        } else {
            return {
                success: false,
                error: data.message || 'Login failed'
            };
        }
    } catch (error) {
        console.error('Authentication error:', error);
        return {
            success: false,
            error: 'Network error. Please check if the server is running.'
        };
    }
}

// Enhanced Login Function with Real Database
async function handleLogin(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const role = formData.get('role');
    
    if (!role) {
        showNotification('Please select a role', 'error');
        return;
    }
    
    const submitButton = event.target.querySelector('button[type="submit"]');
    const removeLoading = addLoadingState(submitButton, 'Signing in...');
    
    try {
        // Authenticate with real database
        const authResult = await authenticateUser(email, password, role);
        
        if (authResult.success) {
            // Store user data and token
            AppState.isLoggedIn = true;
            AppState.currentUser = authResult.user;
            AppState.authToken = authResult.token;
            
            // Save to localStorage
            saveUserData();
            
            // Update UI immediately
            updateLoginStatus();
            
            removeLoading();
            
            // Redirect based on role
            if (role === 'admin') {
                showSuccessModal('Admin Login Successful!', 'Welcome to Admin Dashboard!');
                setTimeout(() => {
                    if (window.location.pathname.includes('/pages/')) {
                        window.location.href = 'admin.html';
                    } else {
                        window.location.href = 'pages/admin.html';
                    }
                }, 2000);
            } else {
                showSuccessModal('Student Login Successful!', 'Welcome to MicroCourses!');
                setTimeout(() => {
                    if (window.location.pathname.includes('/pages/')) {
                        window.location.href = 'courses.html';
                    } else {
                        window.location.href = 'pages/courses.html';
                    }
                }, 2000);
            }
        } else {
            removeLoading();
            showNotification(authResult.error, 'error');
        }
    } catch (error) {
        removeLoading();
        showNotification('Login failed. Please try again.', 'error');
        console.error('Login error:', error);
    }
}

// Enhanced Registration with Real Database
async function handleRegister(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    const role = formData.get('role');
    
    if (!role) {
        showNotification('Please select an account type', 'error');
        return;
    }
    
    const submitButton = event.target.querySelector('button[type="submit"]');
    const removeLoading = addLoadingState(submitButton, 'Creating account...');
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name,
                email,
                password,
                role
            })
        });

        const data = await response.json();

        if (response.ok) {
            // Store user data and token
            AppState.isLoggedIn = true;
            AppState.currentUser = data.user;
            AppState.authToken = data.token;
            
            // Save to localStorage
            saveUserData();
            
            // Update UI immediately
            updateLoginStatus();
            
            removeLoading();
            
            // Redirect based on role
            if (role === 'admin') {
                showSuccessModal('Admin Account Created!', 'Welcome to Admin Dashboard!');
                setTimeout(() => {
                    if (window.location.pathname.includes('/pages/')) {
                        window.location.href = 'admin.html';
                    } else {
                        window.location.href = 'pages/admin.html';
                    }
                }, 2000);
            } else {
                showSuccessModal('Student Account Created!', 'Welcome to MicroCourses!');
                setTimeout(() => {
                    if (window.location.pathname.includes('/pages/')) {
                        window.location.href = 'courses.html';
                    } else {
                        window.location.href = 'pages/courses.html';
                    }
                }, 2000);
            }
        } else {
            removeLoading();
            showNotification(data.message || 'Registration failed', 'error');
        }
    } catch (error) {
        removeLoading();
        showNotification('Registration failed. Please try again.', 'error');
        console.error('Registration error:', error);
    }
}

// Course Upload
function handleCourseUpload(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const title = formData.get('title');
    const instructor = formData.get('instructor');
    const duration = formData.get('duration');
    const level = formData.get('level');
    const description = formData.get('description');
    const image = formData.get('image') || 'https://via.placeholder.com/300x200';
    
    const submitButton = event.target.querySelector('button[type="submit"]');
    const removeLoading = addLoadingState(submitButton, 'Uploading course...');
    
    simulateAPICall(() => {
        const newCourse = {
            id: Date.now(),
            title,
            instructor,
            duration: parseInt(duration),
            level,
            description,
            image: image,
            lessons: [
                {
                    id: 1,
                    title: "Introduction",
                    duration: "5 min",
                    completed: false
                },
                {
                    id: 2,
                    title: "Getting Started",
                    duration: "10 min",
                    completed: false
                }
            ],
            status: AppState.currentUser && AppState.currentUser.role === 'admin' ? 'active' : 'pending'
        };
        
        AppState.courses.push(newCourse);
        saveUserData();
        removeLoading();
        event.target.reset();
        
        // Show different messages based on user role
        if (AppState.currentUser && AppState.currentUser.role === 'admin') {
            showSuccessModal('Course Added!', 'Your course has been successfully added to the platform.');
        } else {
            showSuccessModal('Course Uploaded!', 'Your course has been successfully uploaded and is pending review.');
        }
    }, 2000, 'Uploading your course...');
}

// Admin Functions
function approveCourse(courseId) {
    const course = PENDING_COURSES.find(c => c.id === courseId);
    if (course) {
        AppState.courses.push(course);
        PENDING_COURSES.splice(PENDING_COURSES.indexOf(course), 1);
        renderAdminPage();
        showSuccessModal('Course Approved!', 'The course has been approved and is now available.');
    }
}

function rejectCourse(courseId) {
    const courseIndex = PENDING_COURSES.findIndex(c => c.id === courseId);
    if (courseIndex !== -1) {
        PENDING_COURSES.splice(courseIndex, 1);
        renderAdminPage();
        showSuccessModal('Course Rejected', 'The course has been rejected.');
    }
}

// Modal Management
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function showSuccessModal(title, message) {
    const modal = document.getElementById('successModal');
    const titleElement = document.getElementById('success-title');
    const messageElement = document.getElementById('success-message');
    
    if (titleElement) titleElement.textContent = title;
    if (messageElement) messageElement.textContent = message;
    
    openModal('successModal');
    
    setTimeout(() => {
        closeModal('successModal');
    }, 3000);
}

// Data Persistence
function saveUserData() {
    const userData = {
        isLoggedIn: AppState.isLoggedIn,
        currentUser: AppState.currentUser,
        authToken: AppState.authToken,
        enrolledCourses: Array.from(AppState.enrolledCourses),
        userProgress: AppState.userProgress
    };
    localStorage.setItem('microcourses_user', JSON.stringify(userData));
}

function loadUserData() {
    const userData = localStorage.getItem('microcourses_user');
    if (userData) {
        const data = JSON.parse(userData);
        AppState.isLoggedIn = data.isLoggedIn || false;
        AppState.currentUser = data.currentUser || null;
        AppState.authToken = data.authToken || null;
        AppState.enrolledCourses = new Set(data.enrolledCourses || []);
        AppState.userProgress = data.userProgress || {};
        
        console.log('Loaded user data:', { isLoggedIn: AppState.isLoggedIn, currentUser: AppState.currentUser });
        
        // Apply role-based styling
        if (data.currentUser && data.currentUser.role) {
            applyRoleBasedAccess(data.currentUser.role);
            
            // Update admin name if on admin page
            if (data.currentUser.role === 'admin' && document.getElementById('admin-name')) {
                document.getElementById('admin-name').textContent = `Welcome, ${data.currentUser.name}!`;
            }
            
            // Update student welcome if on courses page
            if (data.currentUser.role === 'student' && document.getElementById('student-welcome')) {
                const studentWelcome = document.getElementById('student-welcome');
                studentWelcome.style.display = 'block';
                studentWelcome.querySelector('span').textContent = `Welcome, ${data.currentUser.name}!`;
            }
        }
    } else {
        console.log('No user data found in localStorage');
    }
    
    // Update login status UI with a small delay to ensure DOM is ready
    setTimeout(() => {
    updateLoginStatus();
    }, 50);
}

// Load user data from real auth system
async function loadUserDataFromAuth() {
    try {
        // Check if auth system is available
        if (window.authState) {
            if (authState.isLoggedInUser()) {
                const user = authState.getCurrentUser();
                AppState.isLoggedIn = true;
                AppState.currentUser = user;
                AppState.authToken = authState.token;
                
                console.log('Loaded user data from auth system:', user);
                
                // Verify token with server
                const result = await authAPI.getCurrentUser();
                if (!result.success) {
                    console.log('Token invalid, logging out');
                    await authState.logout();
                    AppState.isLoggedIn = false;
                    AppState.currentUser = null;
                    AppState.authToken = null;
                }
            } else {
                AppState.isLoggedIn = false;
                AppState.currentUser = null;
                AppState.authToken = null;
            }
        } else {
            // Fallback to old system
            loadUserData();
        }
    } catch (error) {
        console.error('Error loading user data from auth:', error);
        AppState.isLoggedIn = false;
        AppState.currentUser = null;
        AppState.authToken = null;
    }
}

// Apply role-based access control
function applyRoleBasedAccess(role) {
    console.log('Applying role-based access for role:', role);
    const body = document.body;
    
    // Remove existing role classes
    body.classList.remove('role-student', 'role-admin', 'role-creator');
    
    // Add role-specific class
    if (role) {
        body.classList.add(`role-${role}`);
    }
    
    // Hide/show navigation sections based on role
    const navSections = document.querySelectorAll('.nav-section');
    navSections.forEach((section, index) => {
        const sectionTitle = section.querySelector('h4');
        if (sectionTitle) {
            const sectionName = sectionTitle.textContent.toLowerCase().trim();
            console.log(`Processing section: ${sectionName} for role: ${role}`);
            
            if (role === 'student') {
                // Students can see: Learner, Creator, Auth (same as register page)
                // Hide: Admin only
                if (sectionName.includes('admin')) {
                    section.style.display = 'none';
                    console.log(`Hiding ${sectionName} for student`);
                } else {
                    section.style.display = 'block';
                    console.log(`Showing ${sectionName} for student`);
                }
            } else if (role === 'admin') {
                // Admins can see: Creator, Admin, Auth
                // Hide: Learner (same as register page)
                if (sectionName.includes('learner')) {
                    section.style.display = 'none !important';
                    section.style.visibility = 'hidden !important';
                    section.style.opacity = '0 !important';
                    section.style.height = '0 !important';
                    section.style.overflow = 'hidden !important';
                    console.log(`FORCE HIDING ${sectionName} for admin`);
                } else {
                    section.style.display = 'block';
                    section.style.visibility = 'visible';
                    section.style.opacity = '1';
                    section.style.height = 'auto';
                    section.style.overflow = 'visible';
                    console.log(`Showing ${sectionName} for admin`);
                }
            } else if (role === 'creator') {
                // Creators can see: Creator, Auth
                // Hide: Learner, Admin
                if (sectionName.includes('learner') || sectionName.includes('admin')) {
                    section.style.display = 'none';
                    console.log(`Hiding ${sectionName} for creator`);
                } else {
                    section.style.display = 'block';
                    console.log(`Showing ${sectionName} for creator`);
                }
            } else {
                // Non-logged in users see all sections
                section.style.display = 'block';
                console.log(`Showing ${sectionName} for non-logged user`);
            }
        }
    });
}

// Utility Functions
function renderCurrentPage() {
    switch (AppState.currentPage) {
        case 'courses':
            renderCoursesPage();
            break;
        case 'progress':
            renderProgressPage();
            break;
        case 'admin':
            renderAdminPage();
            break;
    }
}

function goBack() {
    window.history.back();
}

// Enhanced Navigation Functions
function navigateToCourseDetail(courseId) {
    NavigationManager.pushState('course-detail', { courseId });
    window.location.href = `pages/course-detail.html?id=${courseId}`;
}

function navigateToLearning(courseId, lessonId) {
    NavigationManager.pushState('learning', { courseId, lessonId });
    window.location.href = `pages/learning.html?lesson=${courseId}-${lessonId}`;
}

function navigateToCourses() {
    NavigationManager.pushState('courses');
    window.location.href = 'pages/courses.html';
}

function navigateToProgress() {
    NavigationManager.pushState('progress');
    window.location.href = 'pages/progress.html';
}

function navigateToCreator() {
    NavigationManager.pushState('creator');
    window.location.href = 'pages/creator.html';
}

function navigateToAdmin() {
    NavigationManager.pushState('admin');
    window.location.href = 'pages/admin.html';
}

function navigateToHome() {
    NavigationManager.pushState('home');
    window.location.href = '../index.html';
}

// Smart back navigation
function smartGoBack() {
    const previousPage = NavigationManager.getPreviousPage();
    if (previousPage) {
        switch (previousPage.page) {
            case 'courses':
                navigateToCourses();
                break;
            case 'progress':
                navigateToProgress();
                break;
            case 'creator':
                navigateToCreator();
                break;
            case 'admin':
                navigateToAdmin();
                break;
            case 'home':
                navigateToHome();
                break;
            default:
                window.history.back();
        }
    } else {
        window.history.back();
    }
}

// Close modals when clicking outside
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        const modalId = event.target.id;
        closeModal(modalId);
    }
});

// Smooth scrolling for anchor links
document.addEventListener('click', function(event) {
    if (event.target.matches('a[href^="#"]')) {
        event.preventDefault();
        const targetId = event.target.getAttribute('href').slice(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Enhanced Loading States
function addLoadingState(button, text = 'Loading...') {
    const originalText = button.innerHTML;
    button.innerHTML = `<span class="loading"></span> ${text}`;
    button.disabled = true;
    button.classList.add('loading');
    
    return function removeLoadingState() {
        button.innerHTML = originalText;
        button.disabled = false;
        button.classList.remove('loading');
    };
}

// Enhanced API simulation with loading states
function simulateAPICall(callback, delay = 1000, loadingText = 'Loading...') {
    AppState.isLoading = true;
    showLoadingOverlay(loadingText);
    
    setTimeout(() => {
        AppState.isLoading = false;
        hideLoadingOverlay();
        if (callback) callback();
    }, delay);
}

// Loading overlay
function showLoadingOverlay(text = 'Loading...') {
    let overlay = document.getElementById('loading-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'loading-overlay';
        overlay.className = 'loading-overlay';
        overlay.innerHTML = `
            <div class="loading-content">
                <div class="loading-spinner"></div>
                <p>${text}</p>
            </div>
        `;
        document.body.appendChild(overlay);
    }
    overlay.style.display = 'flex';
}

function hideLoadingOverlay() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

// Enhanced Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Staggered animation observer
const staggerObserver = new IntersectionObserver(function(entries) {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animate-in');
            }, index * 100);
        }
    });
}, observerOptions);

// Enhanced animation setup
function setupAnimations() {
    // Basic fade-in elements
    const animatedElements = document.querySelectorAll('.course-card, .progress-card, .card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });
    
    // Staggered animations for grids
    const gridItems = document.querySelectorAll('.courses-grid .course-card');
    gridItems.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        staggerObserver.observe(el);
    });
    
    // Hero animations
    const heroElements = document.querySelectorAll('.animated-text, .hero-subtitle, .hero-buttons');
    heroElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200 + 300);
    });
}

// Initialize animations when DOM is ready
document.addEventListener('DOMContentLoaded', setupAnimations);

// Setup About Page Animations
function setupAboutPageAnimations() {
    // Only run on home page
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        setupScrollAnimations();
        setupNewsletterForm();
        setupSocialLinks();
    }
}

// Setup scroll-triggered animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Add staggered animation for cards
                if (entry.target.classList.contains('feature-card') || 
                    entry.target.classList.contains('student-card') || 
                    entry.target.classList.contains('review-card')) {
                    const cards = entry.target.parentElement.children;
                    Array.from(cards).forEach((card, index) => {
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.feature-card, .student-card, .review-card, .step-item');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Setup newsletter form functionality
function setupNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (!newsletterForm) return;

    const emailInput = newsletterForm.querySelector('.newsletter-input');
    const submitBtn = newsletterForm.querySelector('.newsletter-btn');

    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleNewsletterSubmission(emailInput.value);
        });
    }

    if (emailInput) {
        emailInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleNewsletterSubmission(this.value);
            }
        });
    }
}

// Handle newsletter submission
function handleNewsletterSubmission(email) {
    if (!email || !isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    // Add loading state
    const submitBtn = document.querySelector('.newsletter-btn');
    const originalContent = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        showNotification('Thank you for subscribing to our newsletter!', 'success');
        document.querySelector('.newsletter-input').value = '';
        submitBtn.innerHTML = originalContent;
        submitBtn.disabled = false;
    }, 2000);
}

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Setup social links with hover effects
function setupSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.1)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Enhanced notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--glass-bg);
        backdrop-filter: blur(20px);
        border: 1px solid var(--glass-border);
        border-radius: 12px;
        padding: 1rem 1.5rem;
        color: white;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        box-shadow: var(--shadow-heavy);
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Add smooth scrolling for anchor links
function setupSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize smooth scrolling
document.addEventListener('DOMContentLoaded', function() {
    setupSmoothScrolling();
});

// Logout functionality
async function handleLogout() {
    console.log('handleLogout called');
    
    // Show confirmation modal
    const confirmLogout = confirm('Are you sure you want to logout?');
    
    if (confirmLogout) {
        console.log('User confirmed logout');
        
        try {
            // Use real auth system if available
            if (window.authState) {
                await authState.logout();
                console.log('Logged out via auth system');
            } else {
                // Fallback to old system
                AppState.isLoggedIn = false;
                AppState.currentUser = null;
                AppState.authToken = null;
                AppState.enrolledCourses.clear();
                AppState.userProgress = {};
                
                // Clear localStorage
                localStorage.removeItem('microcourses_user');
                console.log('User data cleared');
            }
            
            // Remove role-based styling
            document.body.classList.remove('role-student', 'role-admin', 'logged-in');
            
            // Reset navigation visibility
            const navSections = document.querySelectorAll('.nav-section');
            navSections.forEach(section => {
                section.style.display = 'block';
            });
            
            // Update UI immediately
            updateLoginStatus();
            
            // Show success message
            showNotification('Logged out successfully!', 'success');
            
            // Redirect to home page after a short delay
            setTimeout(() => {
                console.log('Redirecting to home page');
                // Check if we're in pages folder and adjust path accordingly
                if (window.location.pathname.includes('/pages/')) {
                    window.location.href = '../index.html';
                } else {
                    window.location.href = 'index.html';
                }
            }, 1500);
        } catch (error) {
            console.error('Logout error:', error);
            showNotification('Error during logout. Please try again.', 'error');
        }
    } else {
        console.log('User cancelled logout');
    }
}

// Check login status and show/hide logout button
function updateLoginStatus() {
    console.log('=== updateLoginStatus called ===');
    console.log('isLoggedIn:', AppState.isLoggedIn);
    console.log('currentUser:', AppState.currentUser);
    
    const logoutButtons = document.querySelectorAll('.logout-btn');
    const loginButtons = document.querySelectorAll('.login-btn');
    const userInfoElements = document.querySelectorAll('.user-info');
    
    console.log('Found logout buttons:', logoutButtons.length);
    console.log('Found login buttons:', loginButtons.length);
    console.log('Found user info elements:', userInfoElements.length);
    
    if (AppState.isLoggedIn && AppState.currentUser) {
        console.log('✅ User is logged in, showing logout buttons');
        
        // Add logged-in class to body
        document.body.classList.add('logged-in');
        
        // Apply role-based access control
        applyRoleBasedAccess(AppState.currentUser.role);
        
        // Force hide learner section for admin
        if (AppState.currentUser.role === 'admin') {
            forceHideLearnerForAdmin();
        }
        
        // Show logout buttons and hide login buttons
        logoutButtons.forEach((btn, index) => {
            if (btn) {
                btn.style.display = 'inline-flex';
                btn.style.visibility = 'visible';
                btn.style.opacity = '1';
                btn.style.background = '#dc2626';
                btn.style.color = 'white';
                btn.style.border = 'none';
                btn.style.padding = '0.75rem 1rem';
                btn.style.borderRadius = '8px';
                btn.style.fontWeight = '600';
                btn.style.cursor = 'pointer';
                btn.style.margin = '0.25rem 0';
                console.log(`✅ Showing logout button ${index}`, btn);
            }
        });
        
        loginButtons.forEach((btn, index) => {
            if (btn) {
                btn.style.display = 'none';
                btn.style.visibility = 'hidden';
                btn.style.opacity = '0';
                console.log(`❌ Hiding login button ${index}`);
            }
        });
        
        // Update user info in navigation
        userInfoElements.forEach((element, index) => {
            if (element) {
                element.innerHTML = `
                    <span class="user-name">${AppState.currentUser.name}</span>
                    <span class="user-role">${AppState.currentUser.role}</span>
                `;
                element.style.display = 'block';
                element.style.visibility = 'visible';
                element.style.opacity = '1';
                console.log(`✅ Showing user info ${index}`);
            }
        });
    } else {
        console.log('❌ User is not logged in, hiding logout buttons');
        
        // Remove logged-in class from body
        document.body.classList.remove('logged-in');
        
        // Reset navigation visibility for non-logged users
        applyRoleBasedAccess(null);
        
        // Hide logout buttons and show login buttons
        logoutButtons.forEach((btn, index) => {
            if (btn) {
                btn.style.display = 'none';
                btn.style.visibility = 'hidden';
                btn.style.opacity = '0';
                console.log(`❌ Hiding logout button ${index}`);
            }
        });
        
        loginButtons.forEach((btn, index) => {
            if (btn) {
                btn.style.display = 'inline-flex';
                btn.style.visibility = 'visible';
                btn.style.opacity = '1';
                console.log(`✅ Showing login button ${index}`);
            }
        });
        
        // Hide user info
        userInfoElements.forEach((element, index) => {
            if (element) {
                element.style.display = 'none';
                element.style.visibility = 'hidden';
                element.style.opacity = '0';
                console.log(`❌ Hiding user info ${index}`);
            }
        });
    }
    
    console.log('=== updateLoginStatus completed ===');
}

// Manual trigger for testing logout button visibility
function testLogoutButton() {
    console.log('Testing logout button visibility...');
    updateLoginStatus();
    
    // Force show logout button for testing
    const logoutButtons = document.querySelectorAll('.logout-btn');
    logoutButtons.forEach(btn => {
        if (btn) {
            btn.style.display = 'inline-flex';
            btn.style.backgroundColor = 'red';
            console.log('Force showing logout button');
        }
    });
}

// Quick test function to show logout button immediately
function showLogoutNow() {
    console.log('🚀 Forcing logout button to show...');
    
    // Set login state
    AppState.isLoggedIn = true;
    AppState.currentUser = {
        name: 'Test User',
        email: 'test@example.com',
        role: 'student'
    };
    
    // Save to localStorage
    saveUserData();
    
    // Add logged-in class to body
    document.body.classList.add('logged-in');
    
    // Force show logout button with very visible styling
    const logoutButtons = document.querySelectorAll('.logout-btn');
    console.log('Found logout buttons:', logoutButtons.length);
    
    logoutButtons.forEach((btn, index) => {
        if (btn) {
            btn.style.display = 'inline-flex';
            btn.style.visibility = 'visible';
            btn.style.opacity = '1';
            btn.style.backgroundColor = 'red';
            btn.style.color = 'white';
            btn.style.padding = '10px 20px';
            btn.style.borderRadius = '5px';
            btn.style.border = '2px solid white';
            btn.style.fontSize = '16px';
            btn.style.fontWeight = 'bold';
            btn.style.zIndex = '9999';
            btn.style.position = 'relative';
            console.log(`✅ Logout button ${index} forced to show`, btn);
        }
    });
    
    // Hide login buttons
    const loginButtons = document.querySelectorAll('.login-btn');
    loginButtons.forEach((btn, index) => {
        if (btn) {
            btn.style.display = 'none';
            console.log(`❌ Hiding login button ${index}`);
        }
    });
    
    // Show user info
    const userInfoElements = document.querySelectorAll('.user-info');
    userInfoElements.forEach((element, index) => {
        if (element) {
            element.innerHTML = `
                <span class="user-name">Test User</span>
                <span class="user-role">student</span>
            `;
            element.style.display = 'block';
            element.style.visibility = 'visible';
            element.style.opacity = '1';
            console.log(`✅ Showing user info ${index}`);
        }
    });
    
    console.log('🎉 Logout button should now be visible! Check the navigation area.');
}

// Force refresh login status - useful for debugging
function forceRefreshLoginStatus() {
    console.log('Force refreshing login status...');
    loadUserData();
    updateLoginStatus();
}

// Test different user roles
function testUserRole(role) {
    console.log(`🧪 Testing user role: ${role}`);
    
    AppState.isLoggedIn = true;
    AppState.currentUser = {
        name: `Test ${role}`,
        email: `test-${role}@example.com`,
        role: role
    };
    
    saveUserData();
    updateLoginStatus();
    
    console.log(`✅ Now logged in as ${role}. Check navigation sections.`);
}

// Test admin navigation specifically
function testAdminNavigation() {
    console.log('👨‍💼 Testing admin navigation...');
    
    AppState.isLoggedIn = true;
    AppState.currentUser = {
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'admin'
    };
    
    saveUserData();
    updateLoginStatus();
    
    // Force hide learner section for admin
    forceHideLearnerForAdmin();
    
    // Check which sections are visible
    const sections = document.querySelectorAll('.nav-section');
    sections.forEach((section, index) => {
        const title = section.querySelector('h4');
        if (title) {
            const sectionName = title.textContent.toLowerCase().trim();
            const isVisible = section.style.display !== 'none';
            console.log(`Section ${index}: ${sectionName} - ${isVisible ? 'VISIBLE' : 'HIDDEN'}`);
        }
    });
    
    console.log('✅ Admin navigation test completed. Should see: Creator, Admin, Auth (NO Learner)');
}

// Test student navigation specifically
function testStudentNavigation() {
    console.log('👨‍🎓 Testing student navigation...');
    
    AppState.isLoggedIn = true;
    AppState.currentUser = {
        name: 'Student User',
        email: 'student@example.com',
        role: 'student'
    };
    
    saveUserData();
    updateLoginStatus();
    
    // Check which sections are visible
    const sections = document.querySelectorAll('.nav-section');
    sections.forEach((section, index) => {
        const title = section.querySelector('h4');
        if (title) {
            const sectionName = title.textContent.toLowerCase().trim();
            const isVisible = section.style.display !== 'none';
            console.log(`Section ${index}: ${sectionName} - ${isVisible ? 'VISIBLE' : 'HIDDEN'}`);
        }
    });
    
    console.log('✅ Student navigation test completed. Should see: Learner, Creator, Auth (NO Admin)');
}

// Force hide learner section for admin
function forceHideLearnerForAdmin() {
    console.log('🚫 FORCE HIDING LEARNER SECTION FOR ADMIN...');
    
    const sections = document.querySelectorAll('.nav-section');
    sections.forEach((section, index) => {
        const title = section.querySelector('h4');
        if (title) {
            const sectionName = title.textContent.toLowerCase().trim();
            if (sectionName.includes('learner')) {
                // Force hide with multiple methods
                section.style.display = 'none !important';
                section.style.visibility = 'hidden !important';
                section.style.opacity = '0 !important';
                section.style.height = '0 !important';
                section.style.overflow = 'hidden !important';
                section.style.position = 'absolute !important';
                section.style.left = '-9999px !important';
                section.style.top = '-9999px !important';
                section.style.width = '0 !important';
                section.style.padding = '0 !important';
                section.style.margin = '0 !important';
                section.style.border = 'none !important';
                section.style.background = 'transparent !important';
                section.style.zIndex = '-9999 !important';
                section.setAttribute('hidden', 'true');
                section.classList.add('hidden');
                console.log(`✅ FORCE HIDDEN learner section ${index}`);
            }
        }
    });
    
    console.log('🎉 LEARNER SECTION FORCE HIDDEN FOR ADMIN!');
}

// Force show logout button for any logged-in user
function forceShowLogout() {
    console.log('🚀 Forcing logout button to show for current user...');
    
    if (AppState.isLoggedIn && AppState.currentUser) {
        const logoutButtons = document.querySelectorAll('.logout-btn');
        console.log('Found logout buttons:', logoutButtons.length);
        
        logoutButtons.forEach((btn, index) => {
            if (btn) {
                btn.style.display = 'inline-flex';
                btn.style.visibility = 'visible';
                btn.style.opacity = '1';
                btn.style.background = '#dc2626';
                btn.style.color = 'white';
                btn.style.border = 'none';
                btn.style.padding = '0.75rem 1rem';
                btn.style.borderRadius = '8px';
                btn.style.fontWeight = '600';
                btn.style.cursor = 'pointer';
                btn.style.margin = '0.25rem 0';
                btn.style.alignItems = 'center';
                btn.style.gap = '0.5rem';
                console.log(`✅ Logout button ${index} is now visible!`, btn);
            }
        });
        
        // Hide login buttons
        const loginButtons = document.querySelectorAll('.login-btn');
        loginButtons.forEach((btn, index) => {
            if (btn) {
                btn.style.display = 'none';
                console.log(`❌ Hiding login button ${index}`);
            }
        });
        
        console.log('🎉 Logout button should now be visible for', AppState.currentUser.role);
    } else {
        console.log('❌ No user logged in. Please login first.');
    }
}

// SPECIFIC FIX FOR STUDENT LOGOUT - Force show logout button
function forceShowLogoutForStudent() {
    console.log('🎓 FORCING LOGOUT BUTTON FOR STUDENT...');
    
    // Find all logout buttons and make them super visible
    const logoutButtons = document.querySelectorAll('.logout-btn');
    console.log('Found logout buttons for student:', logoutButtons.length);
    
    logoutButtons.forEach((btn, index) => {
        if (btn) {
            // Force all styles to make it visible
            btn.style.display = 'inline-flex !important';
            btn.style.visibility = 'visible !important';
            btn.style.opacity = '1 !important';
            btn.style.background = '#dc2626 !important';
            btn.style.color = 'white !important';
            btn.style.border = 'none !important';
            btn.style.padding = '0.75rem 1rem !important';
            btn.style.borderRadius = '8px !important';
            btn.style.fontWeight = '600 !important';
            btn.style.cursor = 'pointer !important';
            btn.style.margin = '0.25rem 0 !important';
            btn.style.alignItems = 'center !important';
            btn.style.gap = '0.5rem !important';
            btn.style.position = 'relative !important';
            btn.style.zIndex = '9999 !important';
            btn.style.boxShadow = '0 2px 4px rgba(0,0,0,0.3) !important';
            console.log(`✅ Student logout button ${index} is now FORCED visible!`, btn);
        }
    });
    
    // Hide login buttons
    const loginButtons = document.querySelectorAll('.login-btn');
    loginButtons.forEach((btn, index) => {
        if (btn) {
            btn.style.display = 'none !important';
            console.log(`❌ Hiding login button ${index} for student`);
        }
    });
    
    console.log('🎉 STUDENT LOGOUT BUTTON IS NOW VISIBLE!');
}

// IMMEDIATE FIX: Force show logout button right now
function showLogoutButtonNow() {
    console.log('🚀 FORCING LOGOUT BUTTON TO SHOW RIGHT NOW!');
    
    // Set user as logged in
    AppState.isLoggedIn = true;
    AppState.currentUser = {
        name: 'Test User',
        email: 'test@example.com',
        role: 'student'
    };
    
    // Save to localStorage
    localStorage.setItem('microcourses_user', JSON.stringify({
        isLoggedIn: true,
        currentUser: AppState.currentUser,
        authToken: null,
        enrolledCourses: [],
        userProgress: {}
    }));
    
    // Find all logout buttons and make them visible
    const logoutButtons = document.querySelectorAll('.logout-btn');
    console.log('Found logout buttons:', logoutButtons.length);
    
    logoutButtons.forEach((btn, index) => {
        if (btn) {
            btn.style.display = 'inline-flex';
            btn.style.visibility = 'visible';
            btn.style.opacity = '1';
            btn.style.background = '#dc2626';
            btn.style.color = 'white';
            btn.style.border = 'none';
            btn.style.padding = '0.75rem 1rem';
            btn.style.borderRadius = '8px';
            btn.style.fontWeight = '600';
            btn.style.cursor = 'pointer';
            console.log(`✅ Logout button ${index} is now visible!`, btn);
        }
    });
    
    // Hide login buttons
    const loginButtons = document.querySelectorAll('.login-btn');
    loginButtons.forEach((btn, index) => {
        if (btn) {
            btn.style.display = 'none';
            console.log(`❌ Hiding login button ${index}`);
        }
    });
    
    // Show user info
    const userInfoElements = document.querySelectorAll('.user-info');
    userInfoElements.forEach((element, index) => {
        if (element) {
            element.innerHTML = `
                <span class="user-name">Test User</span>
                <span class="user-role">student</span>
            `;
            element.style.display = 'block';
            element.style.visibility = 'visible';
            element.style.opacity = '1';
            console.log(`✅ Showing user info ${index}`);
        }
    });
    
    console.log('🎉 LOGOUT BUTTON SHOULD NOW BE VISIBLE IN THE NAVIGATION!');
    return true;
}

// Export functions for global access
window.navigateTo = navigateTo;
window.navigateToCourseDetail = navigateToCourseDetail;
window.navigateToLearning = navigateToLearning;
window.navigateToCourses = navigateToCourses;
window.navigateToProgress = navigateToProgress;
window.navigateToCreator = navigateToCreator;
window.navigateToAdmin = navigateToAdmin;
window.navigateToHome = navigateToHome;
window.smartGoBack = smartGoBack;
window.openModal = openModal;
window.closeModal = closeModal;
window.enrollInCourse = enrollInCourse;
window.startLesson = startLesson;
window.toggleLesson = toggleLesson;
window.approveCourse = approveCourse;
window.rejectCourse = rejectCourse;
window.goBack = goBack;
window.addLoadingState = addLoadingState;
window.simulateAPICall = simulateAPICall;
window.setupAboutPageAnimations = setupAboutPageAnimations;
window.handleLogout = handleLogout;
window.updateLoginStatus = updateLoginStatus;
window.forceRefreshLoginStatus = forceRefreshLoginStatus;
window.testLogoutButton = testLogoutButton;
window.showLogoutNow = showLogoutNow;
window.showLogoutButtonNow = showLogoutButtonNow;
window.testUserRole = testUserRole;
window.testAdminNavigation = testAdminNavigation;
window.testStudentNavigation = testStudentNavigation;
window.forceHideLearnerForAdmin = forceHideLearnerForAdmin;
window.forceShowLogout = forceShowLogout;
window.forceShowLogoutForStudent = forceShowLogoutForStudent;
