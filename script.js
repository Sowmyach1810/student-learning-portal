
const courses = [
    {
        id: 1,
        title: "Web Development",
        category: "Programming",
        duration: "8 Weeks",
        description: "Learn HTML, CSS and JavaScript to build responsive websites.",
        level: "Beginner"
    },
    {
        id: 2,
        title: "Python Programming",
        category: "Programming",
        duration: "6 Weeks",
        description: "Learn Python basics, programming concepts and practical coding.",
        level: "Beginner"
    },
    {
        id: 3,
        title: "Graphic Design",
        category: "Design",
        duration: "5 Weeks",
        description: "Explore design principles, layouts, colors and creative tools.",
        level: "Beginner"
    },
    {
        id: 4,
        title: "Digital Marketing",
        category: "Business",
        duration: "6 Weeks",
        description: "Understand SEO, social media and online marketing strategies.",
        level: "Intermediate"
    },
    {
        id: 5,
        title: "Data Science",
        category: "Data Science",
        duration: "10 Weeks",
        description: "Explore data analysis, visualization and basic data science concepts.",
        level: "Intermediate"
    },
    {
        id: 6,
        title: "Java Programming",
        category: "Programming",
        duration: "8 Weeks",
        description: "Learn Java fundamentals and object-oriented programming.",
        level: "Beginner"
    }
];

let enrollments = JSON.parse(localStorage.getItem("enrollments")) || [];
let selectedCourse = null;

const courseList = document.getElementById("courseList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const detailsSection = document.getElementById("courseDetails");
const detailsContent = document.getElementById("detailsContent");
const enrollButton = document.getElementById("enrollButton");
const dashboardList = document.getElementById("dashboardList");
const enrolledCount = document.getElementById("enrolledCount");

function saveEnrollments() {
    localStorage.setItem("enrollments", JSON.stringify(enrollments));
}

function displayCourses() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredCourses = courses.filter(course => {
        const matchesSearch =
            course.title.toLowerCase().includes(searchText) ||
            course.description.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            course.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    courseList.innerHTML = "";

    if (filteredCourses.length === 0) {
        courseList.innerHTML =
            '<p class="empty">No courses found.</p>';
        return;
    }

    filteredCourses.forEach(course => {
        const card = document.createElement("div");
        card.className = "course-card";

        const title = document.createElement("h3");
        title.textContent = course.title;

        const category = document.createElement("span");
        category.className = "category";
        category.textContent = course.category;

        const description = document.createElement("p");
        description.textContent = course.description;

        const duration = document.createElement("p");
        duration.textContent = "Duration: " + course.duration;

        const level = document.createElement("p");
        level.textContent = "Level: " + course.level;

        const button = document.createElement("button");
        button.textContent = "View Details";
        button.addEventListener("click", () => showDetails(course.id));

        card.append(title, category, description, duration, level, button);
        courseList.appendChild(card);
    });
}

function showDetails(id) {
    selectedCourse = courses.find(course => course.id === id);

    if (!selectedCourse) return;

    detailsContent.innerHTML = "";

    const title = document.createElement("h3");
    title.textContent = selectedCourse.title;

    const description = document.createElement("p");
    description.textContent = selectedCourse.description;

    const category = document.createElement("p");
    category.textContent = "Category: " + selectedCourse.category;

    const duration = document.createElement("p");
    duration.textContent = "Duration: " + selectedCourse.duration;

    const level = document.createElement("p");
    level.textContent = "Level: " + selectedCourse.level;

    detailsContent.append(title, description, category, duration, level);

    const alreadyEnrolled = enrollments.some(
        item => item.id === selectedCourse.id
    );

    enrollButton.disabled = alreadyEnrolled;
    enrollButton.textContent = alreadyEnrolled ? "Already Enrolled" : "Enroll Now";

    detailsSection.hidden = false;
    detailsSection.scrollIntoView({ behavior: "smooth" });
}

document.getElementById("closeDetails").addEventListener("click", () => {
    detailsSection.hidden = true;
});

enrollButton.addEventListener("click", () => {
    if (!selectedCourse) return;

    const alreadyEnrolled = enrollments.some(
        item => item.id === selectedCourse.id
    );

    if (alreadyEnrolled) return;

    enrollments.push({
        id: selectedCourse.id,
        progress: 0
    });

    saveEnrollments();
    displayDashboard();

    enrollButton.disabled = true;
    enrollButton.textContent = "Already Enrolled";

    alert("You have successfully enrolled in this course!");
});

function displayDashboard() {
    dashboardList.innerHTML = "";
    enrolledCount.textContent =
        "Enrolled Courses: " + enrollments.length;

    if (enrollments.length === 0) {
        dashboardList.innerHTML =
            '<p class="empty">You have not enrolled in any courses yet.</p>';
        return;
    }

    enrollments.forEach(enrollment => {
        const course = courses.find(item => item.id === enrollment.id);

        if (!course) return;

        const item = document.createElement("div");
        item.className = "dashboard-item";

        const title = document.createElement("h3");
        title.textContent = course.title;

        const progressText = document.createElement("p");
        progressText.textContent = "Learning Progress: " + enrollment.progress + "%";

        const progressBar = document.createElement("div");
        progressBar.className = "progress-bar";

        const progressFill = document.createElement("div");
        progressFill.className = "progress-fill";
        progressFill.style.width = enrollment.progress + "%";

        progressBar.appendChild(progressFill);

        const updateButton = document.createElement("button");
        updateButton.textContent =
            enrollment.progress === 100 ? "Completed" : "Update Progress";

        updateButton.disabled = enrollment.progress === 100;

        updateButton.addEventListener("click", () => {
            enrollment.progress = Math.min(enrollment.progress + 20, 100);
            saveEnrollments();
            displayDashboard();
        });

        item.append(title, progressText, progressBar, updateButton);
        dashboardList.appendChild(item);
    });
}

searchInput.addEventListener("input", displayCourses);
categoryFilter.addEventListener("change", displayCourses);

displayCourses();
displayDashboard();
