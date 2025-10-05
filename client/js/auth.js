// Authentication API functions
class AuthAPI {
    constructor() {
        const API_URL = 'http://localhost:5000/api/auth';

        // Backend exposes auth routes at /api/auth
        this.baseURL = 'http://localhost:5000/api/auth';
        this.token = localStorage.getItem('authToken');
    }

    // Set authorization header
    setAuthHeader() {
        return {
            'Content-Type': 'application/json',
            ...(this.token && { 'Authorization': `Bearer ${this.token}` })
        };
    }

    // Register user
    async register(userData) {
        try {
            const response = await fetch(`${this.baseURL}/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });

            const data = await response.json();
            
            if (response.ok && data.success) {
                this.token = data.token;
                localStorage.setItem('authToken', data.token);
                localStorage.setItem('userData', JSON.stringify(data.user));
                return { success: true, user: data.user, token: data.token };
            } else {
                return { success: false, message: data.message || (data.errors && data.errors[0]?.msg) || 'Registration failed' };
            }
        } catch (error) {
            console.error('Registration error:', error);
            return { success: false, message: 'Network error. Please try again.' };
        }
    }

    // Login user
    async login(email, password, role) {
        try {
            const response = await fetch(`${this.baseURL}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password, role })
            });

            const data = await response.json();
            
            if (response.ok && data.success) {
                this.token = data.token;
                localStorage.setItem('authToken', data.token);
                localStorage.setItem('userData', JSON.stringify(data.user));
                return { success: true, user: data.user, token: data.token };
            } else {
                return { success: false, message: data.message || (data.errors && data.errors[0]?.msg) || 'Login failed' };
            }
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, message: 'Network error. Please try again.' };
        }
    }

    // Get current user
    async getCurrentUser() {
        try {
            const response = await fetch(`${this.baseURL}/me`, {
                method: 'GET',
                headers: this.setAuthHeader()
            });

            const data = await response.json();
            
            if (data.success) {
                return { success: true, user: data.user };
            } else {
                this.logout();
                return { success: false, message: 'Session expired' };
            }
        } catch (error) {
            console.error('Get user error:', error);
            this.logout();
            return { success: false, message: 'Network error' };
        }
    }

    // Logout user
    async logout() {
        try {
            if (this.token) {
                await fetch(`${this.baseURL}/logout`, {
                    method: 'POST',
                    headers: this.setAuthHeader()
                });
            }
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            this.token = null;
            localStorage.removeItem('authToken');
            localStorage.removeItem('userData');
        }
    }

    // Check if user is authenticated
    isAuthenticated() {
        return !!this.token && !!localStorage.getItem('userData');
    }

    // Get stored user data
    getStoredUserData() {
        const userData = localStorage.getItem('userData');
        return userData ? JSON.parse(userData) : null;
    }

    // Update stored user data
    updateStoredUserData(user) {
        localStorage.setItem('userData', JSON.stringify(user));
    }
}

// Global auth instance
window.authAPI = new AuthAPI();

// Authentication state management
class AuthState {
    constructor() {
        this.isLoggedIn = false;
        this.currentUser = null;
        this.token = null;
        this.loadFromStorage();
    }

    loadFromStorage() {
        const token = localStorage.getItem('authToken');
        const userData = localStorage.getItem('userData');
        
        if (token && userData) {
            this.token = token;
            this.currentUser = JSON.parse(userData);
            this.isLoggedIn = true;
        }
    }

    async login(user, token) {
        this.isLoggedIn = true;
        this.currentUser = user;
        this.token = token;
        
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(user));
        
        // Update global AppState
        if (window.AppState) {
            window.AppState.isLoggedIn = true;
            window.AppState.currentUser = user;
            window.AppState.authToken = token;
        }
        
        // Update UI
        this.updateUI();
    }

    async logout() {
        this.isLoggedIn = false;
        this.currentUser = null;
        this.token = null;
        
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
        
        // Update global AppState
        if (window.AppState) {
            window.AppState.isLoggedIn = false;
            window.AppState.currentUser = null;
            window.AppState.authToken = null;
        }
        
        // Update UI
        this.updateUI();
    }

    updateUI() {
        // Trigger navigation update
        if (window.updateLoginStatus) {
            window.updateLoginStatus();
        }
        
        // Trigger role-based access
        if (window.applyRoleBasedAccess && this.currentUser) {
            window.applyRoleBasedAccess(this.currentUser.role);
        }
    }

    getCurrentUser() {
        return this.currentUser;
    }

    isLoggedInUser() {
        return this.isLoggedIn;
    }

    hasRole(role) {
        return this.currentUser && this.currentUser.role === role;
    }
}

// Global auth state instance
window.authState = new AuthState();

// Authentication UI helpers
class AuthUI {
    static showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        // Hide notification
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    static showLoading(element, text = 'Loading...') {
        const originalText = element.innerHTML;
        element.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${text}`;
        element.disabled = true;
        
        return () => {
            element.innerHTML = originalText;
            element.disabled = false;
        };
    }

    static clearForm(form) {
        form.reset();
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.classList.remove('error');
        });
    }

    static markFieldError(field, message) {
        field.classList.add('error');
        let errorElement = field.parentNode.querySelector('.field-error');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'field-error';
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }

    static clearFieldError(field) {
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    static validateForm(form, rules) {
        let isValid = true;
        const errors = {};

        rules.forEach(rule => {
            const field = form.querySelector(`[name="${rule.name}"]`);
            if (!field) return;

            // Clear previous errors
            this.clearFieldError(field);

            // Validate field
            const value = field.value.trim();
            let fieldValid = true;

            // Required validation
            if (rule.required && !value) {
                errors[rule.name] = rule.requiredMessage || `${rule.name} is required`;
                fieldValid = false;
            }

            // Email validation
            if (fieldValid && rule.type === 'email' && value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    errors[rule.name] = 'Please enter a valid email address';
                    fieldValid = false;
                }
            }

            // Password validation
            if (fieldValid && rule.type === 'password' && value) {
                if (value.length < 6) {
                    errors[rule.name] = 'Password must be at least 6 characters';
                    fieldValid = false;
                }
            }

            // Confirm password validation
            if (fieldValid && rule.name === 'confirmPassword' && value) {
                const password = form.querySelector('[name="password"]').value;
                if (value !== password) {
                    errors[rule.name] = 'Passwords do not match';
                    fieldValid = false;
                }
            }

            if (!fieldValid) {
                this.markFieldError(field, errors[rule.name]);
                isValid = false;
            }
        });

        return { isValid, errors };
    }
}

// Make AuthUI globally available
window.AuthUI = AuthUI;
