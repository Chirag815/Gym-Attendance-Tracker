// Get references to HTML elements
const markAttendanceBtn = document.getElementById('markAttendanceBtn');
const resetAttendanceBtn = document.getElementById('resetAttendanceBtn');
const totalDaysElem = document.getElementById('totalDays');
const attendanceHistoryElem = document.getElementById('attendanceHistory');

// Load attendance history from LocalStorage when the page loads
document.addEventListener('DOMContentLoaded', loadAttendance);

// Event listener for marking attendance
markAttendanceBtn.addEventListener('click', markAttendance);

// Event listener for resetting attendance
resetAttendanceBtn.addEventListener('click', resetAttendance);

function markAttendance() {
    const today = new Date().toLocaleDateString();

    // Get existing attendance from LocalStorage
    let attendance = JSON.parse(localStorage.getItem('attendance')) || [];

    // Check if today's date is already in attendance
    if (!attendance.includes(today)) {
        attendance.push(today); // Add today's date
        localStorage.setItem('attendance', JSON.stringify(attendance)); // Save to LocalStorage
        loadAttendance(); // Update UI
        showAlert("Attendance marked successfully!", "success");
    } else {
        showAlert("You've already marked attendance for today!", "error");
    }
}

function loadAttendance() {
    const attendance = JSON.parse(localStorage.getItem('attendance')) || [];
    totalDaysElem.textContent = attendance.length;

    attendanceHistoryElem.innerHTML = '';
    attendance.forEach(date => { // Display in reverse order directly
        const li = document.createElement('li');
        li.textContent = date;
        fadeInElement(li);
        attendanceHistoryElem.prepend(li); // Insert at the top
    });
}

function resetAttendance() {
    // Clear attendance data from LocalStorage
    localStorage.removeItem('attendance');

    // Update the UI
    loadAttendance();

    // Show a reset confirmation message
    showAlert("Attendance has been reset. Start fresh!", "success");
}

function showAlert(message, type) {
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }

    const alertDiv = document.createElement('div');
    alertDiv.className = `alert ${type}`;
    alertDiv.textContent = message;
    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

function fadeInElement(element) {
    element.style.opacity = 0;
    element.style.transition = "opacity 0.5s";
    requestAnimationFrame(() => {
        element.style.opacity = 1;
    });
}
