// Sample course data
const coursesData = [
    {
        code: "ACT201",
        name: "Principles of Accounting",
        faculty: "Dr. Sarah Johnson",
        sections: [
            { section: "02", time: "9:00 AM - 10:20 AM", examDay: "Monday", totalSeats: 60, booked: 45, remaining: 15 },
            { section: "03", time: "10:30 AM - 11:50 AM", examDay: "Tuesday", totalSeats: 60, booked: 52, remaining: 8 },
            { section: "04", time: "1:00 PM - 2:20 PM", examDay: "Wednesday", totalSeats: 60, booked: 38, remaining: 22 },
            { section: "05", time: "2:30 PM - 3:50 PM", examDay: "Thursday", totalSeats: 60, booked: 60, remaining: 0 },
            { section: "06", time: "4:00 PM - 5:20 PM", examDay: "Friday", totalSeats: 60, booked: 41, remaining: 19 },
            { section: "07", time: "11:00 AM - 12:20 PM", examDay: "Monday", totalSeats: 60, booked: 47, remaining: 13 },
            { section: "08", time: "3:00 PM - 4:20 PM", examDay: "Tuesday", totalSeats: 60, booked: 55, remaining: 5 },
            { section: "09", time: "8:30 AM - 9:50 AM", examDay: "Wednesday", totalSeats: 60, booked: 32, remaining: 28 }
        ]
    },
    {
        code: "CSE110",
        name: "Programming Language I",
        faculty: "Prof. Michael Chen",
        sections: [
            { section: "01", time: "8:00 AM - 9:20 AM", examDay: "Monday", totalSeats: 50, booked: 50, remaining: 0 },
            { section: "02", time: "9:30 AM - 10:50 AM", examDay: "Tuesday", totalSeats: 50, booked: 42, remaining: 8 }
        ]
    },
    {
        code: "MAT101",
        name: "Calculus I",
        faculty: "Dr. Robert Williams",
        sections: [
            { section: "01", time: "11:00 AM - 12:20 PM", examDay: "Thursday", totalSeats: 70, booked: 65, remaining: 5 },
            { section: "02", time: "2:00 PM - 3:20 PM", examDay: "Friday", totalSeats: 70, booked: 48, remaining: 22 }
        ]
    },
    {
        code: "ENG101",
        name: "English Composition",
        faculty: "Prof. Emily Davis",
        sections: [
            { section: "01", time: "10:00 AM - 11:20 AM", examDay: "Monday", totalSeats: 40, booked: 40, remaining: 0 },
            { section: "02", time: "1:00 PM - 2:20 PM", examDay: "Wednesday", totalSeats: 40, booked: 35, remaining: 5 }
        ]
    },
    {
        code: "PHY101",
        name: "Physics I",
        faculty: "Dr. James Wilson",
        sections: [
            { section: "01", time: "9:00 AM - 10:20 AM", examDay: "Tuesday", totalSeats: 55, booked: 55, remaining: 0 },
            { section: "02", time: "3:00 PM - 4:20 PM", examDay: "Thursday", totalSeats: 55, booked: 40, remaining: 15 }
        ]
    }
];

let selectedCourses = [];

// DOM Elements
const coursesTable = document.getElementById('coursesTable');
const selectedCoursesList = document.getElementById('selectedCoursesList');
const searchInput = document.getElementById('courseSearch');
const searchBtn = document.getElementById('searchBtn');
const toast = document.getElementById('toast');

// Available course info elements
const availableInfoElements = {
    courseName: document.getElementById('availableCourseName'),
    faculty: document.getElementById('availableFaculty'),
    section: document.getElementById('availableSection'),
    time: document.getElementById('availableTime'),
    examDay: document.getElementById('availableExamDay'),
    totalSeat: document.getElementById('availableTotalSeat'),
    seatBooked: document.getElementById('availableSeatBooked'),
    remaining: document.getElementById('availableRemaining')
};

// Selected course info elements
const selectedInfoElements = {
    courseName: document.getElementById('selectedCourseName'),
    faculty: document.getElementById('selectedFaculty'),
    section: document.getElementById('selectedSection'),
    time: document.getElementById('selectedTime'),
    examDay: document.getElementById('selectedExamDay'),
    totalSeat: document.getElementById('selectedTotalSeat'),
    seatBooked: document.getElementById('selectedSeatBooked'),
    remaining: document.getElementById('selectedRemaining')
};

// Initialize the application
function init() {
    populateCoursesTable();
    setupEventListeners();
    updateSelectedCoursesList();
}

// Populate courses table
function populateCoursesTable(filter = '') {
    coursesTable.innerHTML = '';
    
    coursesData.forEach(course => {
        course.sections.forEach(section => {
            const courseCode = `${course.code}: sec-${section.section}`;
            
            // Apply filter
            if (filter && !courseCode.toLowerCase().includes(filter.toLowerCase())) {
                return;
            }
            
            const isSelected = selectedCourses.some(
                selected => selected.code === course.code && selected.section === section.section
            );
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="course-code">${course.code}: sec-${section.section}</td>
                <td>${section.section}</td>
                <td>${section.time}</td>
                <td>${section.examDay}</td>
                <td>${section.totalSeats}</td>
                <td>${section.booked}</td>
                <td><span class="${section.remaining === 0 ? 'no-seats' : 'has-seats'}">${section.remaining}</span></td>
                <td>
                    <button class="action-btn ${isSelected ? 'selected' : ''}" 
                            onclick="handleCourseAction('${course.code}', '${section.section}')"
                            ${section.remaining === 0 ? 'disabled' : ''}>
                        ${isSelected ? 'Selected' : (section.remaining === 0 ? 'Full' : 'Select')}
                    </button>
                </td>
            `;
            
            // Add hover event to show course info
            row.addEventListener('mouseenter', () => {
                showCourseInfo(course, section, 'available');
            });
            
            coursesTable.appendChild(row);
        });
    });
}

// Show course info in the info panel
function showCourseInfo(course, section, type) {
    const elements = type === 'available' ? availableInfoElements : selectedInfoElements;
    
    elements.courseName.textContent = course.name;
    elements.faculty.textContent = course.faculty;
    elements.section.textContent = section.section;
    elements.time.textContent = section.time;
    elements.examDay.textContent = section.examDay;
    elements.totalSeat.textContent = section.totalSeats;
    elements.seatBooked.textContent = section.booked;
    elements.remaining.textContent = section.remaining;
    
    // Color code the remaining seats
    if (section.remaining === 0) {
        elements.remaining.style.color = '#dc3545';
        elements.remaining.style.fontWeight = 'bold';
    } else if (section.remaining < 10) {
        elements.remaining.style.color = '#ffc107';
        elements.remaining.style.fontWeight = 'bold';
    } else {
        elements.remaining.style.color = '#28a745';
        elements.remaining.style.fontWeight = 'bold';
    }
}

// Handle course selection/deselection
function handleCourseAction(courseCode, sectionNumber) {
    const course = coursesData.find(c => c.code === courseCode);
    const section = course.sections.find(s => s.section === sectionNumber);
    
    const isAlreadySelected = selectedCourses.some(
        selected => selected.code === courseCode && selected.section === sectionNumber
    );
    
    if (isAlreadySelected) {
        // Remove from selected courses
        selectedCourses = selectedCourses.filter(
            selected => !(selected.code === courseCode && selected.section === sectionNumber)
        );
        showToast('Course removed from selection', 'info');
    } else {
        // Check if course already selected in another section
        const hasSameCourse = selectedCourses.some(selected => selected.code === courseCode);
        
        if (hasSameCourse) {
            showToast('You can only select one section per course', 'warning');
            return;
        }
        
        // Check if section has available seats
        if (section.remaining === 0) {
            showToast('No seats available in this section', 'error');
            return;
        }
        
        // Add to selected courses
        selectedCourses.push({
            code: courseCode,
            section: sectionNumber,
            name: course.name,
            faculty: course.faculty,
            time: section.time,
            examDay: section.examDay,
            totalSeats: section.totalSeats,
            booked: section.booked,
            remaining: section.remaining
        });
        
        showToast('Course added to selection', 'success');
    }
    
    updateSelectedCoursesList();
    populateCoursesTable(searchInput.value);
    
    // Update selected course info if we have selected courses
    if (selectedCourses.length > 0) {
        const lastSelected = selectedCourses[selectedCourses.length - 1];
        const selectedCourse = coursesData.find(c => c.code === lastSelected.code);
        const selectedSection = selectedCourse.sections.find(s => s.section === lastSelected.section);
        showCourseInfo(selectedCourse, selectedSection, 'selected');
    } else {
        clearSelectedInfo();
    }
}

// Update selected courses list
function updateSelectedCoursesList() {
    selectedCoursesList.innerHTML = '';
    
    if (selectedCourses.length === 0) {
        selectedCoursesList.innerHTML = '<p class="empty-message">No courses selected yet</p>';
        return;
    }
    
    selectedCourses.forEach((course, index) => {
        const courseItem = document.createElement('div');
        courseItem.className = 'course-item';
        courseItem.innerHTML = `
            <div class="course-item-info">
                <div class="course-item-code">${course.code} - ${course.name}</div>
                <div class="course-item-section">Section: ${course.section} | Time: ${course.time}</div>
            </div>
            <button class="course-item-remove" onclick="removeSelectedCourse(${index})">
                <i class="fas fa-times"></i> Remove
            </button>
        `;
        
        // Add click event to show info
        courseItem.addEventListener('click', () => {
            const selectedCourse = coursesData.find(c => c.code === course.code);
            const selectedSection = selectedCourse.sections.find(s => s.section === course.section);
            showCourseInfo(selectedCourse, selectedSection, 'selected');
        });
        
        selectedCoursesList.appendChild(courseItem);
    });
}

// Remove selected course
function removeSelectedCourse(index) {
    selectedCourses.splice(index, 1);
    updateSelectedCoursesList();
    populateCoursesTable(searchInput.value);
    showToast('Course removed', 'info');
    
    if (selectedCourses.length === 0) {
        clearSelectedInfo();
    }
}

// Clear selected course info
function clearSelectedInfo() {
    Object.values(selectedInfoElements).forEach(element => {
        element.textContent = '-';
        element.style.color = '';
        element.style.fontWeight = '';
    });
}

// Show toast notification
function showToast(message, type = 'info') {
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        warning: '#ffc107',
        info: '#17a2b8'
    };
    
    toast.textContent = message;
    toast.style.background = colors[type] || colors.info;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Setup event listeners
function setupEventListeners() {
    searchBtn.addEventListener('click', () => {
        populateCoursesTable(searchInput.value);
    });
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            populateCoursesTable(searchInput.value);
        }
    });
    
    searchInput.addEventListener('input', () => {
        if (!searchInput.value) {
            populateCoursesTable('');
        }
    });
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);