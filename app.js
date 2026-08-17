let courses = [
  { id: 1, name: "Theology I", category: "humanities", semester: "2024-1" },
  { id: 2, name: "Fundamentals of Chemistry", category: "science", semester: "2024-1" },
  { id: 3, name: "Programming", category: "programming", semester: "2024-1" },
  { id: 4, name: "Engineering Projects Workshop", category: "other", semester: "2024-1" },
  { id: 5, name: "Philosophical Anthropology", category: "humanities", semester: "2024-1" },
  { id: 6, name: "Intro to Algebra and Geometry", category: "math", semester: "2024-1" },
  { id: 7, name: "Introduction to Calculus", category: "math", semester: "2024-1" },
  { id: 8, name: "Foundations of Engineering", category: "other", semester: "2024-1" },

  { id: 9, name: "Theology II", category: "humanities", semester: "2024-2" },
  { id: 10, name: "Linear Algebra", category: "math", semester: "2024-2" },
  { id: 11, name: "Calculus I", category: "math", semester: "2024-2" },
  { id: 12, name: "Introduction to Mechanics", category: "science", semester: "2024-2" },
  { id: 13, name: "Fundamentals of Economics", category: "other", semester: "2024-2" },
  { id: 14, name: "Elective: Latin American Identity", category: "humanities", semester: "2024-2" },

  { id: 15, name: "Theology III", category: "humanities", semester: "2025-1" },
  { id: 16, name: "Differential Equations", category: "math", semester: "2025-1" },
  { id: 17, name: "Calculus II", category: "math", semester: "2025-1" },
  { id: 18, name: "Mechanics and Waves", category: "science", semester: "2025-1" },
  { id: 19, name: "Probability Theory", category: "math", semester: "2025-1" },
  { id: 20, name: "Self-Leadership I", category: "other", semester: "2025-1" },

  { id: 21, name: "Electricity and Magnetism", category: "science", semester: "2025-2" },
  { id: 22, name: "Statics", category: "science", semester: "2025-2" },
  { id: 23, name: "Applied Statistics", category: "math", semester: "2025-2" },
  { id: 24, name: "Thermodynamics", category: "science", semester: "2025-2" },
  { id: 25, name: "Ethics", category: "humanities", semester: "2025-2" },
  { id: 26, name: "Self-Leadership II", category: "other", semester: "2025-2" },

  { id: 27, name: "Programming Paradigms", category: "programming", semester: "2026-1" },
  { id: 28, name: "Low-Level Programming", category: "programming", semester: "2026-1" },
  { id: 29, name: "Databases", category: "programming", semester: "2026-1" },
  { id: 30, name: "Philosophy of Science", category: "humanities", semester: "2026-1" },
  { id: 31, name: "Self-Leadership III", category: "other", semester: "2026-1" },
  { id: 36, name: "Statistical Methods", category: "math", semester: "2026-1" },

  { id: 32, name: "Operating Systems and Networks", category: "programming", semester: "2026-2" },
  { id: 33, name: "Computer Architecture", category: "programming", semester: "2026-2" },
  { id: 34, name: "Data Structures and Algorithms", category: "programming", semester: "2026-2" },
  { id: 35, name: "Web Technologies", category: "programming", semester: "2026-2" },
  { id: 37, name: "3D Design and Fabrication Workshop", category: "other", semester: "2026-2" },
];

let nextId = 38;

const courseList = document.querySelector("#course-list");
const noResults = document.querySelector("#no-results");
const search = document.querySelector("#search");
const categories = document.querySelector("#categories");
const addForm = document.querySelector("#add-form");

let activeCategory = "all";

function createCourseItem(course) {
  const li = document.createElement("li");
  li.className = "course-item";
  li.dataset.id = course.id;
  li.dataset.category = course.category;

  const name = document.createElement("strong");
  name.textContent = course.name;

  const info = document.createElement("span");
  info.className = "course-info";
  info.textContent = " (" + course.category + ", " + course.semester + ")";

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-course";
  removeButton.textContent = "Remove";

  li.append(name, info, removeButton);
  return li;
}

function renderCourses(list) {
  courseList.innerHTML = "";

  list.forEach(function (course) {
    const li = createCourseItem(course);
    courseList.append(li);
  });

  noResults.hidden = list.length > 0;
}

function applyFilters() {
  const query = search.value.trim().toLowerCase();

  const filtered = courses.filter(function (course) {
    const matchesText = course.name.toLowerCase().includes(query);
    const matchesCategory =
      activeCategory === "all" || course.category === activeCategory;
    return matchesText && matchesCategory;
  });

  renderCourses(filtered);
}

applyFilters();

search.addEventListener("input", applyFilters);

categories.addEventListener("click", function (event) {
  const button = event.target.closest(".chip-category");
  if (!button) return;

  categories
    .querySelectorAll(".chip-category")
    .forEach(function (b) {
      b.classList.remove("active");
    });
  button.classList.add("active");

  activeCategory = button.dataset.category;
  applyFilters();
});

courseList.addEventListener("click", function (event) {
  const button = event.target.closest(".remove-course");
  if (!button) return;

  const li = button.closest(".course-item");
  const id = Number(li.dataset.id);

  courses = courses.filter(function (course) {
    return course.id !== id;
  });

  applyFilters();
});

addForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const newName = document.querySelector("#new-name").value.trim();
  const newCategory = document.querySelector("#new-category").value;
  const newSemester = document.querySelector("#new-semester").value.trim();

  if (!newName || !newSemester) return;

  courses.push({
    id: nextId,
    name: newName,
    category: newCategory,
    semester: newSemester,
  });
  nextId = nextId + 1;

  applyFilters();
  addForm.reset();
});

const contactForm = document.querySelector("#contact-form");
const contactSuccess = document.querySelector("#contact-success");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameField = document.querySelector("#name");
  const email = document.querySelector("#email");
  const message = document.querySelector("#message");

  const errorName = document.querySelector("#error-name");
  const errorEmail = document.querySelector("#error-email");
  const errorMessage = document.querySelector("#error-message");

  let formValid = true;

  if (nameField.value.trim() === "") {
    errorName.textContent = "Please enter your name.";
    formValid = false;
  } else {
    errorName.textContent = "";
  }

  const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailFormat.test(email.value.trim())) {
    errorEmail.textContent = "Enter a valid email address.";
    formValid = false;
  } else {
    errorEmail.textContent = "";
  }

  if (message.value.trim() === "") {
    errorMessage.textContent = "Write a message.";
    formValid = false;
  } else {
    errorMessage.textContent = "";
  }

  if (!formValid) {
    contactSuccess.hidden = true;
    return;
  }

  contactSuccess.hidden = false;
  contactForm.reset();
});

document.querySelector("#name").addEventListener("input", function () {
  document.querySelector("#error-name").textContent = "";
});
document.querySelector("#email").addEventListener("input", function () {
  document.querySelector("#error-email").textContent = "";
});
document.querySelector("#message").addEventListener("input", function () {
  document.querySelector("#error-message").textContent = "";
});

const themeButton = document.querySelector("#toggle-theme");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark-theme");

  const isDark = document.body.classList.contains("dark-theme");
  themeButton.setAttribute("aria-pressed", isDark);
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
});