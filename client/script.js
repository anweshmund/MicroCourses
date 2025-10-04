// MicroCourses LMS - Main JavaScript File

// Global State Management
const AppState = {
    currentUser: null,
    currentPage: 'home',
    courses: [],
    userProgress: {},
    enrolledCourses: new Set(),
    isLoggedIn: false,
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
    loadUserData();
    setupAboutPageAnimations();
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

// Enhanced Authentication
function handleLogin(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    const submitButton = event.target.querySelector('button[type="submit"]');
    const removeLoading = addLoadingState(submitButton, 'Signing in...');
    
    simulateAPICall(() => {
        AppState.isLoggedIn = true;
        AppState.currentUser = { email, name: email.split('@')[0] };
        saveUserData();
        removeLoading();
        closeModal('loginModal');
        showSuccessModal('Login Successful!', 'Welcome back to MicroCourses!');
    }, 1200, 'Authenticating your credentials...');
}

function handleRegister(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    
    const submitButton = event.target.querySelector('button[type="submit"]');
    const removeLoading = addLoadingState(submitButton, 'Creating account...');
    
    simulateAPICall(() => {
        AppState.isLoggedIn = true;
        AppState.currentUser = { email, name };
        saveUserData();
        removeLoading();
        closeModal('registerModal');
        showSuccessModal('Registration Successful!', 'Welcome to MicroCourses!');
    }, 1500, 'Creating your account...');
}

// Course Upload
function handleCourseUpload(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const courseData = {
        title: formData.get('title'),
        description: formData.get('description'),
        duration: parseInt(formData.get('duration')),
        difficulty: formData.get('difficulty')
    };
    
    // Simulate API call
    setTimeout(() => {
        showSuccessModal('Course Submitted!', 'Your course has been submitted for review.');
        event.target.reset();
    }, 1000);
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
        AppState.enrolledCourses = new Set(data.enrolledCourses || []);
        AppState.userProgress = data.userProgress || {};
    }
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
