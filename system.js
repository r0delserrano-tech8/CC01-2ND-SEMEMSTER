// --- STATE MANAGEMENT ---
// We check if a user is currently logged in
var currentUser = localStorage.getItem('currentUser');

// --- ON LOAD ---
document.addEventListener('DOMContentLoaded', function() {
    if (currentUser) {
        showDashboard();
    } else {
        showLogin();
    }
    // Initialize date and time
    updateDateTime();
    // Update time every second
    setInterval(updateDateTime, 1000);
});

// --- DATE AND TIME FUNCTIONS ---
function updateDateTime() {
    var now = new Date();
    
    // Get individual date components
    var dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    var dayName = dayNames[now.getDay()];
    var monthName = monthNames[now.getMonth()];
    var day = now.getDate();
    var year = now.getFullYear();
    
    // Get time components
    var hours = now.getHours();
    var minutes = now.getMinutes();
    var seconds = now.getSeconds();
    var ampm = hours >= 12 ? 'PM' : 'AM';
    
    // Convert to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    
    // Add leading zeros
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    
    // Format the date string
    var dateString = dayName + ', ' + monthName + ' ' + day + ', ' + year;
    var timeString = hours + ':' + minutes + ':' + seconds + ' ' + ampm;
    
    // Update the display elements
    var dateElement = document.getElementById('currentDate');
    if (dateElement) {
        dateElement.innerHTML = dateString + '<br><small style="font-size:0.7em;">' + timeString + '</small>';
    }
}

// Get current date/time as formatted string
function getCurrentDateTime() {
    var now = new Date();
    var dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    var dayName = dayNames[now.getDay()];
    var monthName = monthNames[now.getMonth()];
    var day = now.getDate();
    var year = now.getFullYear();
    
    var hours = now.getHours();
    var minutes = now.getMinutes();
    var ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    
    return monthName + ' ' + day + ', ' + year + ' ' + hours + ':' + minutes + ' ' + ampm;
}

// Get current date only (for comparison/display)
function getCurrentDate() {
    var now = new Date();
    var dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    var dayName = dayNames[now.getDay()];
    var monthName = monthNames[now.getMonth()];
    var day = now.getDate();
    var year = now.getFullYear();
    
    return dayName + ', ' + monthName + ' ' + day + ', ' + year;
}

// --- NAVIGATION FUNCTIONS ---
function showLogin() {
    hideAll();
    document.getElementById('login-section').classList.add('active');
}

function showRegister() {
    hideAll();
    document.getElementById('register-section').classList.add('active');
}

function showDashboard() {
    hideAll();
    document.getElementById('dashboard-section').classList.add('active');
    document.getElementById('displayUser').innerText = currentUser;
    loadStudents();
    loadAnnouncements();
    updateStats();
    updateDateTime();
}

function hideAll() {
    var elements = document.querySelectorAll('.form-box');
    for (var i = 0; i < elements.length; i++) {
        elements[i].classList.remove('active');
    }
}

// --- TAB NAVIGATION ---
function switchTab(tabName) {
    // Hide all tab contents
    var tabContents = document.querySelectorAll('.tab-content');
    for (var i = 0; i < tabContents.length; i++) {
        tabContents[i].classList.remove('active');
    }
    
    // Remove active class from all tab buttons
    var tabButtons = document.querySelectorAll('.tab-btn');
    for (var i = 0; i < tabButtons.length; i++) {
        tabButtons[i].classList.remove('active');
    }
    
    // Show selected tab content
    document.getElementById('tab-' + tabName).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// --- AUTHENTICATION LOGIC ---

// Handle Registration
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var user = document.getElementById('regUser').value.trim();
    var pass = document.getElementById('regPass').value;

    // Validation
    if (!user || !pass) {
        alert('Please enter both username and password!');
        return;
    }

    if (pass.length < 4) {
        alert('Password must be at least 4 characters!');
        return;
    }

    // Check if username already exists
    var existingUser = localStorage.getItem('user_' + user);
    if (existingUser) {
        alert('Username already exists! Please choose a different username.');
        return;
    }

    // Save to localStorage
    localStorage.setItem('user_' + user, pass);
    alert('Registration Successful! Please Login.');
    
    // Reset form and switch to login
    document.getElementById('registerForm').reset();
    showLogin();
});

// Handle Login
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var user = document.getElementById('loginUser').value.trim();
    var pass = document.getElementById('loginPass').value;

    // Validation
    if (!user || !pass) {
        alert('Please enter both username and password!');
        return;
    }

    // Check credentials
    var storedPass = localStorage.getItem('user_' + user);
    
    if (storedPass && storedPass === pass) {
        currentUser = user;
        localStorage.setItem('currentUser', user);
        showDashboard();
        document.getElementById('loginForm').reset();
    } else {
        alert('Invalid Username or Password! Please check your credentials or register first.');
    }
});

// Handle Logout
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    showLogin();
    alert('You have been logged out successfully.');
}

// Handle Exit
function exitApp() {
    if (confirm('Are you sure you want to exit the application?')) {
        window.close();
        window.location.href = 'about:blank';
    }
}

// --- STUDENT CRUD OPERATIONS ---

// 1. Add or Update Student (with automatic date)
function saveStudent() {
    var id = document.getElementById('studentId').value;
    var studentIdNum = document.getElementById('studentIdNum').value.trim();
    var name = document.getElementById('studentName').value.trim();
    var course = document.getElementById('studentCourse').value.trim();
    var year = document.getElementById('studentYear').value.trim();
    var age = document.getElementById('studentAge').value.trim();
    var phone = document.getElementById('studentPhone').value.trim();

    if (studentIdNum === '' || name === '' || course === '' || year === '' || age === '') {
        alert('Please fill in all required fields');
        return;
    }

    var students = JSON.parse(localStorage.getItem('school_students')) || [];
    var currentDateTime = getCurrentDateTime();

    if (id) {
        // UPDATE existing student
        var index = -1;
        for (var i = 0; i < students.length; i++) {
            if (students[i].id == id) {
                index = i;
                break;
            }
        }
        if (index !== -1) {
            students[index] = { 
                id: id, 
                studentIdNum: studentIdNum, 
                name: name, 
                course: course, 
                year: year, 
                age: age, 
                phone: phone,
                updatedDate: currentDateTime  // Auto-record update date
            };
        }
    } else {
        // ADD new student - check for duplicate student ID
        for (var i = 0; i < students.length; i++) {
            if (students[i].studentIdNum === studentIdNum) {
                alert('Student ID already exists!');
                return;
            }
        }
        var newId = Date.now();
        students.push({ 
            id: newId, 
            studentIdNum: studentIdNum, 
            name: name, 
            course: course, 
            year: year, 
            age: age, 
            phone: phone,
            createdDate: currentDateTime,  // Auto-record creation date
            updatedDate: currentDateTime
        });
    }

    localStorage.setItem('school_students', JSON.stringify(students));
    clearForm();
    loadStudents();
    updateStats();
    alert('Student saved successfully!');
}

// 2. View/Read Students (Load into Table with date)
function loadStudents() {
    var students = JSON.parse(localStorage.getItem('school_students')) || [];
    var tbody = document.getElementById('studentTableBody');
    tbody.innerHTML = '';

    if (students.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;">No students found. Add a student using the Profile tab.</td></tr>';
        return;
    }

    for (var i = 0; i < students.length; i++) {
        var student = students[i];
        var displayDate = student.createdDate || student.updatedDate || 'N/A';
        var row = '<tr>';
        row += '<td>' + student.studentIdNum + '</td>';
        row += '<td>' + student.name + '</td>';
        row += '<td>' + student.course + '</td>';
        row += '<td>' + student.year + '</td>';
        row += '<td>' + student.age + '</td>';
        row += '<td>' + student.phone + '</td>';
        row += '<td>' + displayDate + '</td>';
        row += '<td>';
        row += '<button class="action-btn edit-btn" onclick="editStudent(' + student.id + ')"> Edit</button>';
        row += '<button class="action-btn delete-btn" onclick="deleteStudent(' + student.id + ')">Delete</button>';
        row += '</td>';
        row += '</tr>';
        tbody.innerHTML += row;
    }
}

// 3. Search Student
function searchStudent() {
    var query = document.getElementById('searchInput').value.toLowerCase();
    var students = JSON.parse(localStorage.getItem('school_students')) || [];
    var tbody = document.getElementById('studentTableBody');
    tbody.innerHTML = '';

    if (query === '') {
        loadStudents();
        return;
    }

    for (var i = 0; i < students.length; i++) {
        var student = students[i];
        if (student.name.toLowerCase().indexOf(query) > -1 || 
            student.studentIdNum.toLowerCase().indexOf(query) > -1 ||
            student.course.toLowerCase().indexOf(query) > -1) {
            var displayDate = student.createdDate || student.updatedDate || 'N/A';
            var row = '<tr>';
            row += '<td>' + student.studentIdNum + '</td>';
            row += '<td>' + student.name + '</td>';
            row += '<td>' + student.course + '</td>';
            row += '<td>' + student.year + '</td>';
            row += '<td>' + student.age + '</td>';
            row += '<td>' + student.phone + '</td>';
            row += '<td>' + displayDate + '</td>';
            row += '<td>';
            row += '<button class="action-btn edit-btn" onclick="editStudent(' + student.id + ')"> Edit</button>';
            row += '<button class="action-btn delete-btn" onclick="deleteStudent(' + student.id + ')"> Delete</button>';
            row += '</td>';
            row += '</tr>';
            tbody.innerHTML += row;
        }
    }
    
    if (tbody.innerHTML === '') {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;">No students match your search.</td></tr>';
    }
}

// 4. Update Student (Populate Form)
function editStudent(id) {
    var students = JSON.parse(localStorage.getItem('school_students'));
    var student = null;
    
    for (var i = 0; i < students.length; i++) {
        if (students[i].id === id) {
            student = students[i];
            break;
        }
    }

    if (student) {
        // Switch to profile tab and fill form
        switchTab('profile');
        
        document.getElementById('studentId').value = student.id;
        document.getElementById('studentIdNum').value = student.studentIdNum;
        document.getElementById('studentName').value = student.name;
        document.getElementById('studentCourse').value = student.course;
        document.getElementById('studentYear').value = student.year;
        document.getElementById('studentAge').value = student.age;
        document.getElementById('studentPhone').value = student.phone;
    }
}

// 5. Delete Student
function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        var students = JSON.parse(localStorage.getItem('school_students'));
        var newStudents = [];
        for (var i = 0; i < students.length; i++) {
            if (students[i].id !== id) {
                newStudents.push(students[i]);
            }
        }
        localStorage.setItem('school_students', JSON.stringify(newStudents));
        loadStudents();
        updateStats();
    }
}

// Helper: Clear Form
function clearForm() {
    document.getElementById('studentId').value = '';
    document.getElementById('studentIdNum').value = '';
    document.getElementById('studentName').value = '';
    document.getElementById('studentCourse').value = '';
    document.getElementById('studentYear').value = '';
    document.getElementById('studentAge').value = '';
    document.getElementById('studentPhone').value = '';
}

// --- ANNOUNCEMENT FUNCTIONS ---

// Post Announcement (with automatic date)
function postAnnouncement() {
    var text = document.getElementById('announcementText').value.trim();
    
    if (text === '') {
        alert('Please write an announcement first!');
        return;
    }

    var announcements = JSON.parse(localStorage.getItem('announcements')) || [];
    
    var newAnnouncement = {
        id: Date.now(),
        text: text,
        date: getCurrentDateTime(),  // Automatic date/time
        author: currentUser
    };

    announcements.unshift(newAnnouncement);
    localStorage.setItem('announcements', JSON.stringify(announcements));
    
    document.getElementById('announcementText').value = '';
    loadAnnouncements();
    updateStats();
    alert('Announcement posted successfully!');
}

// Load Announcements
function loadAnnouncements() {
    var announcements = JSON.parse(localStorage.getItem('announcements')) || [];
    var container = document.getElementById('announcementList');
    
    if (announcements.length === 0) {
        container.innerHTML = '<p class="no-announcements">No announcements yet. Post your first announcement above!</p>';
        return;
    }

    var html = '';
    for (var i = 0; i < announcements.length; i++) {
        var ann = announcements[i];
        html += '<div class="announcement-item">';
        html += '<p class="announcement-text">' + ann.text + '</p>';
        html += '<div class="announcement-meta">';
        html += '<span>' + ann.author + '</span>';
        html += '<span>' + ann.date + '</span>';
        html += '</div>';
        html += '<button class="delete-announcement" onclick="deleteAnnouncement(' + ann.id + ')">Delete</button>';
        html += '</div>';
    }
    
    container.innerHTML = html;
}

// Delete Announcement
function deleteAnnouncement(id) {
    if (confirm('Are you sure you want to delete this announcement?')) {
        var announcements = JSON.parse(localStorage.getItem('announcements')) || [];
        var newAnnouncements = [];
        
        for (var i = 0; i < announcements.length; i++) {
            if (announcements[i].id !== id) {
                newAnnouncements.push(announcements[i]);
            }
        }
        
        localStorage.setItem('announcements', JSON.stringify(newAnnouncements));
        loadAnnouncements();
        updateStats();
    }
}

// --- STATS UPDATE ---
function updateStats() {
    var students = JSON.parse(localStorage.getItem('school_students')) || [];
    var announcements = JSON.parse(localStorage.getItem('announcements')) || [];
    
    document.getElementById('totalStudents').textContent = students.length;
    document.getElementById('totalGuidelinesAnnouncements').textContent = announcements.length;
}
