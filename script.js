// ===== NEUROSCAN FRONTEND SCRIPT =====
// This file contains shared functionality for all pages
// Note: This is frontend-only, no backend logic

// DOM Ready Function
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    setCurrentYear();
    
    // Initialize page-specific functionality
    initPage();
    
    // Setup navigation active state
    setupNavActiveState();
    
    // Handle form submissions (frontend-only validation)
    setupFormHandlers();
    
    // Initialize animations and reveal effects
    initAnimations();
});

// Set current year in footer copyright
function setCurrentYear() {
    const yearElements = document.querySelectorAll('.current-year');
    const currentYear = new Date().getFullYear();
    
    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
}

// Initialize page-specific functionality
function initPage() {
    // Get current page from body class or URL
    const bodyClasses = document.body.classList;
    
    // Home page initialization
    if (bodyClasses.contains('home-page')) {
        initHomePage();
    }
    
    // Login page initialization
    if (bodyClasses.contains('login-page')) {
        initLoginPage();
    }
    
    // Registration page initialization
    if (bodyClasses.contains('register-page')) {
        initRegisterPage();
    }
    
    // Dashboard page initialization
    if (bodyClasses.contains('dashboard-page')) {
        initDashboardPage();
    }
    
    // Upload page initialization
    if (bodyClasses.contains('upload-page')) {
        initUploadPage();
    }
    
    // History page initialization
    if (bodyClasses.contains('history-page')) {
        initHistoryPage();
    }
    
    // Admin page initialization
    if (bodyClasses.contains('admin-page')) {
        initAdminPage();
    }
}

// Setup navigation active state
function setupNavActiveState() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Setup form handlers for frontend validation
function setupFormHandlers() {
    // Login form handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    // Registration form handler
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleRegistration();
        });
    }
    
    // Upload form handler
    const uploadForm = document.getElementById('uploadForm');
    if (uploadForm) {
        uploadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleUpload();
        });
    }
}

// ===== PAGE-SPECIFIC INITIALIZATION =====

// Home page
function initHomePage() {
    console.log('Initializing Home Page');
    
    // Setup call-to-action buttons
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('This is a frontend-only demo. In a real application, this would redirect to the appropriate page.');
        });
    });
}

// Login page
function initLoginPage() {
    console.log('Initializing Login Page');
    
    // Focus on email field
    const emailField = document.getElementById('email');
    if (emailField) {
        emailField.focus();
    }
}

// Registration page
function initRegisterPage() {
    console.log('Initializing Registration Page');
    
    // Password validation
    const passwordField = document.getElementById('password');
    const confirmField = document.getElementById('confirmPassword');
    
    if (passwordField && confirmField) {
        confirmField.addEventListener('input', function() {
            if (passwordField.value !== confirmField.value) {
                confirmField.setCustomValidity('Passwords do not match');
            } else {
                confirmField.setCustomValidity('');
            }
        });
    }
}

// Dashboard page
function initDashboardPage() {
    console.log('Initializing Dashboard Page');
    
    // Initialize dashboard cards with dummy data
    updateDashboardCards();
    
    // Setup dashboard navigation buttons
    const uploadBtn = document.getElementById('uploadBtn');
    const historyBtn = document.getElementById('historyBtn');
    
    if (uploadBtn) {
        uploadBtn.addEventListener('click', function() {
            window.location.href = 'entereegvalues.html';
        });
    }
    
    if (historyBtn) {
        historyBtn.addEventListener('click', function() {
            window.location.href = 'history.html';
        });
    }
}

// Upload page
function initUploadPage() {
    console.log('Initializing Upload Page');
    
    // File upload interaction
    const fileInput = document.getElementById('eegFile');
    const uploadArea = document.querySelector('.upload-area');
    
    if (fileInput && uploadArea) {
        // Highlight upload area when file is selected
        fileInput.addEventListener('change', function() {
            if (this.files.length > 0) {
                uploadArea.style.borderColor = 'var(--success)';
                uploadArea.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
                
                // Update upload area text
                const fileName = this.files[0].name;
                document.getElementById('fileName').textContent = `Selected: ${fileName}`;
            }
        });
        
        // Click upload area to trigger file input
        uploadArea.addEventListener('click', function() {
            fileInput.click();
        });
    }
}

// History page
function initHistoryPage() {
    console.log('Initializing History Page');
    
    // Setup search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            filterHistoryTable(this.value);
        });
    }
    
    // Initialize history table with dummy data
    populateHistoryTable();
}

// Admin page
function initAdminPage() {
    console.log('Initializing Admin Page');
    
    // Initialize admin stats with dummy data
    updateAdminStats();
    
    // Setup toggle switches
    setupToggleSwitches();
    
    // Initialize user table with dummy data
    populateUserTable();
}

// ===== PAGE-SPECIFIC FUNCTIONS =====

// Update dashboard cards with dummy data
function updateDashboardCards() {
    const totalUploads = document.getElementById('totalUploads');
    const normalCases = document.getElementById('normalCases');
    const harmfulCases = document.getElementById('harmfulCases');
    
    if (totalUploads) totalUploads.textContent = '24';
    if (normalCases) normalCases.textContent = '18';
    if (harmfulCases) harmfulCases.textContent = '6';
}

// Handle login form submission
function handleLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Frontend-only validation
    if (!email || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }
    
    // In a real application, this would call a backend API
    // For this demo, simulate a successful login
    showMessage('Login successful! Redirecting to dashboard...', 'success');
    
    // Redirect to dashboard after 1.5 seconds
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1500);
}

// Handle registration form submission
function handleRegistration() {
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Frontend-only validation
    if (!fullName || !email || !password || !confirmPassword) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters', 'error');
        return;
    }
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }
    
    // In a real application, this would call a backend API
    // For this demo, simulate a successful registration
    showMessage('Registration successful! Redirecting to login...', 'success');
    
    // Redirect to login page after 1.5 seconds
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
}

// Handle EEG file upload
function handleUpload() {
    const fileInput = document.getElementById('eegFile');
    
    if (!fileInput.files.length) {
        showMessage('Please select a file to upload', 'error');
        return;
    }
    
    const file = fileInput.files[0];
    const allowedExtensions = /(\.csv|\.edf)$/i;
    
    if (!allowedExtensions.exec(file.name)) {
        showMessage('Please upload a CSV or EDF file only', 'error');
        return;
    }
    
    // File size validation (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
        showMessage('File size must be less than 10MB', 'error');
        return;
    }
    
    // In a real application, this would upload the file to a server
    // For this demo, simulate a successful upload
    showMessage(`File "${file.name}" uploaded successfully! Processing EEG data...`, 'success');
    
    // Simulate processing delay
    setTimeout(() => {
        showMessage('Analysis complete! Redirecting to results...', 'success');
        
        // In a real app, this would redirect to a results page
        // For this demo, redirect to history page
        setTimeout(() => {
            window.location.href = 'history.html';
        }, 1500);
    }, 2000);
}

// Populate history table with dummy data
function populateHistoryTable() {
    const historyTable = document.getElementById('historyTable');
    
    if (!historyTable) return;
    
    // Dummy data for demonstration
    const dummyData = [
        { fileName: 'eeg_sample_001.csv', result: 'Normal', confidence: '92%', date: '2023-10-15' },
        { fileName: 'patient_123.edf', result: 'Harmful Pattern', confidence: '87%', date: '2023-10-14' },
        { fileName: 'test_brainwave.csv', result: 'Normal', confidence: '95%', date: '2023-10-12' },
        { fileName: 'eeg_data_alpha.csv', result: 'Abnormal', confidence: '76%', date: '2023-10-10' },
        { fileName: 'clinical_trial_5.edf', result: 'Normal', confidence: '91%', date: '2023-10-08' },
        { fileName: 'patient_456.csv', result: 'Harmful Pattern', confidence: '89%', date: '2023-10-05' },
        { fileName: 'research_data_1.edf', result: 'Normal', confidence: '94%', date: '2023-10-03' },
        { fileName: 'eeg_monitoring.csv', result: 'Abnormal', confidence: '72%', date: '2023-09-28' }
    ];
    
    // Clear existing rows (except header)
    const tbody = historyTable.querySelector('tbody');
    if (tbody) {
        tbody.innerHTML = '';
        
        // Add dummy data rows
        dummyData.forEach(item => {
            const row = document.createElement('tr');
            
            // Determine status class
            let statusClass = 'status-normal';
            if (item.result === 'Harmful Pattern' || item.result === 'Abnormal') statusClass = 'status-danger';
            
            row.innerHTML = `
                <td>${item.fileName}</td>
                <td><span class="${statusClass}">${item.result}</span></td>
                <td>${item.confidence}</td>
                <td>${item.date}</td>
                <td><button class="btn btn-small btn-outline">View Details</button></td>
            `;
            
            tbody.appendChild(row);
        });
    }
}

// Filter history table based on search input
function filterHistoryTable(searchTerm) {
    const table = document.getElementById('historyTable');
    if (!table) return;
    
    const rows = table.querySelectorAll('tbody tr');
    const term = searchTerm.toLowerCase();
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(term) ? '' : 'none';
    });
}

// Update admin stats with dummy data
function updateAdminStats() {
    const totalUsers = document.getElementById('totalUsers');
    const totalAnalyses = document.getElementById('totalAnalyses');
    
    if (totalUsers) totalUsers.textContent = '142';
    if (totalAnalyses) totalAnalyses.textContent = '2,847';
}

// Setup toggle switches in admin panel
function setupToggleSwitches() {
    const toggleSwitches = document.querySelectorAll('.toggle-switch input');
    
    toggleSwitches.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const userId = this.getAttribute('data-user-id');
            const status = this.checked ? 'enabled' : 'disabled';
            
            // In a real application, this would call a backend API
            console.log(`User ${userId} ${status}`);
            showMessage(`User ${userId} ${status}`, 'success');
        });
    });
}

// Populate user table with dummy data
function populateUserTable() {
    const userTable = document.getElementById('userTable');
    
    if (!userTable) return;
    
    // Dummy data for demonstration
    const dummyUsers = [
        { id: 1, name: 'John Smith', email: 'john.smith@example.com', role: 'Researcher', status: true },
        { id: 2, name: 'Maria Garcia', email: 'maria.garcia@example.com', role: 'Clinician', status: true },
        { id: 3, name: 'David Chen', email: 'david.chen@example.com', role: 'Student', status: false },
        { id: 4, name: 'Sarah Johnson', email: 'sarah.j@example.com', role: 'Researcher', status: true },
        { id: 5, name: 'Robert Kim', email: 'robert.kim@example.com', role: 'Clinician', status: true },
        { id: 6, name: 'Lisa Wang', email: 'lisa.wang@example.com', role: 'Student', status: true },
        { id: 7, name: 'Michael Brown', email: 'michael.b@example.com', role: 'Researcher', status: false },
        { id: 8, name: 'Emma Davis', email: 'emma.davis@example.com', role: 'Clinician', status: true }
    ];
    
    // Clear existing rows (except header)
    const tbody = userTable.querySelector('tbody');
    if (tbody) {
        tbody.innerHTML = '';
        
        // Add dummy data rows
        dummyUsers.forEach(user => {
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td>
                    <label class="toggle-switch">
                        <input type="checkbox" data-user-id="${user.id}" ${user.status ? 'checked' : ''}>
                        <span class="toggle-slider"></span>
                    </label>
                </td>
                <td>
                    <button class="btn btn-small btn-outline" onclick="viewUserDetails(${user.id})">View</button>
                    <button class="btn btn-small btn-danger" onclick="deleteUser(${user.id})">Delete</button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
    }
}

// Show message to user
function showMessage(message, type = 'info') {
    // Remove any existing message
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Style the message based on type
    const styles = {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '6px',
        color: 'white',
        fontWeight: '500',
        zIndex: '1000',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        maxWidth: '300px'
    };
    
    // Set background color based on type
    if (type === 'success') {
        styles.backgroundColor = 'var(--success)';
    } else if (type === 'error') {
        styles.backgroundColor = 'var(--danger)';
    } else {
        styles.backgroundColor = 'var(--secondary-blue)';
    }
    
    // Apply styles
    Object.assign(messageDiv.style, styles);
    
    // Add to page
    document.body.appendChild(messageDiv);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.style.opacity = '0';
            messageDiv.style.transition = 'opacity 0.5s';
            
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.remove();
                }
            }, 500);
        }
    }, 5000);
}

// Admin functions (called from HTML onclick)
function viewUserDetails(userId) {
    showMessage(`Viewing details for user ${userId} (demo only)`, 'info');
}

function deleteUser(userId) {
    if (confirm(`Are you sure you want to delete user ${userId}? This is a demo action.`)) {
        showMessage(`User ${userId} deleted (demo only)`, 'success');
    }
}

// ===== ANIMATION INITIALIZER =====
function initAnimations() {
    try {
        // Add initial reveal class to common sections
        const revealSelectors = ['.hero', '.card', '.feature-card', '.nav-link', '.btn', '.upload-area', '.dashboard-card', '.data-table', '.footer'];
        revealSelectors.forEach(sel => {
            document.querySelectorAll(sel).forEach((el, i) => {
                el.classList.add('reveal');
                // add simple stagger classes
                if (i % 4 === 0) el.classList.add('stagger-1');
                if (i % 4 === 1) el.classList.add('stagger-2');
                if (i % 4 === 2) el.classList.add('stagger-3');
                if (i % 4 === 3) el.classList.add('stagger-4');
            });
        });

        // IntersectionObserver for scroll reveal
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        // optional: unobserve after reveal
                        io.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.08 });

            document.querySelectorAll('.reveal').forEach(el => io.observe(el));
        } else {
            // Fallback: reveal all
            document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
        }

        // Small entrance animation for nav links and hero
        document.querySelectorAll('.nav-link').forEach((el, idx) => {
            el.style.transitionDelay = `${idx * 60}ms`;
            el.classList.add('fade-in-up');
            setTimeout(() => el.classList.add('animate'), 10);
        });

        // Buttons get subtle hover pulse effect
        document.querySelectorAll('.btn').forEach(btn => btn.classList.add('pulse-hover'));
    } catch (e) {
        console.warn('Animation init failed:', e);
    }
}
// Add this function to test the statistics
function debugStatistics() {
    console.log('=== DEBUG STATISTICS ===');
    console.log('All Results:', allResults);
    console.log('Filtered Results:', filteredResults);
    console.log('Result Types Count:', {
        normal: allResults.filter(r => r.resultType === 'normal').length,
        abnormal: allResults.filter(r => r.resultType === 'abnormal').length,
        total: allResults.length
    });
    console.log('Latest Result:', latestResult);
    
    // Force update statistics
    updateStatistics();
}

// Add debug button to page (temporary)
const debugBtn = document.createElement('button');
debugBtn.textContent = 'Debug Stats';
debugBtn.style.position = 'fixed';
debugBtn.style.bottom = '10px';
debugBtn.style.right = '10px';
debugBtn.style.zIndex = '10000';
debugBtn.style.padding = '5px 10px';
debugBtn.style.background = '#333';
debugBtn.style.color = 'white';
debugBtn.style.border = 'none';
debugBtn.style.borderRadius = '5px';
debugBtn.style.cursor = 'pointer';
debugBtn.addEventListener('click', debugStatistics);
document.body.appendChild(debugBtn);
// Animated counter for stats - using data from the image
function animateCounters() {
    const counters = document.querySelectorAll('.stat-value');
    
    counters.forEach(counter => {
        const target = counter.id === 'totalUploads' ? 1 : // Total Analyses
                      counter.id === 'normalCases' ? 1 :   // Normal Cases
                      counter.id === 'harmfulCases' ? 0 :  // Abnormal Cases
                      88; // Avg. Confidence
        
        const increment = target / 50;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current = Math.ceil(current + increment);
                counter.textContent = current + (counter.id === 'harmfulCases' ? '' : 
                                   counter.textContent.includes('%') ? '%' : '');
                setTimeout(updateCounter, 30);
            } else {
                counter.textContent = target + (counter.id === 'harmfulCases' ? '' : 
                                   counter.textContent.includes('%') ? '%' : '');
            }
        };
        
        updateCounter();
    });
    
    // Also update confidence meter
    const confidenceMeter = document.querySelector('.meter-fill');
    const confidenceValue = document.querySelector('.meter-value');
    if (confidenceMeter && confidenceValue) {
        confidenceMeter.style.width = '88%';
        confidenceValue.textContent = '88%';
    }
    
    // Update donut chart
    const donutCharts = document.querySelectorAll('.donut-chart');
    donutCharts.forEach(chart => {
        chart.setAttribute('data-percentage', '100'); // 1 out of 1 = 100%
        const segment = chart.querySelector('.donut-segment');
        setTimeout(() => {
            segment.style.strokeDasharray = '100 100';
        }, 500);
    });
}
