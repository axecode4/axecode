// Course Data
const courses = [
  {
    title: "Full Stack Web Development",
    category: "development",
    level: "Beginner to Pro",
    duration: "12 Weeks",
    price: "₹7,999",
    description: "Build responsive websites, REST APIs, and full-stack web applications with modern tools.",
    tags: ["HTML5", "CSS3", "JavaScript", "Node.js", "MySQL"]
  },
  {
    title: "Java Full Stack with Spring Boot",
    category: "development",
    level: "Intermediate",
    duration: "14 Weeks",
    price: "₹9,499",
    description: "Master core Java, Spring Boot microservices, MySQL Workbench, Postman, and Git workflows.",
    tags: ["Java 17", "Spring Boot", "MySQL", "REST API", "Git"]
  },
  {
    title: "Python & Data Science",
    category: "ai",
    level: "Beginner Friendly",
    duration: "10 Weeks",
    price: "₹6,999",
    description: "Learn Python programming, data cleaning, visualization, and applied statistics for real datasets.",
    tags: ["Python", "Pandas", "NumPy", "Matplotlib", "SQL"]
  },
  {
    title: "AI & Machine Learning Foundations",
    category: "ai",
    level: "Intermediate",
    duration: "12 Weeks",
    price: "₹8,999",
    description: "Hands-on supervised and unsupervised ML models, evaluation metrics, and mini AI deployments.",
    tags: ["Scikit-learn", "Regression", "Classification", "Python"]
  },
  {
    title: "C & Python Programming Lab",
    category: "fundamentals",
    level: "Beginner",
    duration: "6 Weeks",
    price: "₹3,499",
    description: "Build strong logic, loops, functions, pointers, and problem-solving confidence from scratch.",
    tags: ["C", "Python", "Logic Building", "Debugging"]
  },
  {
    title: "Frontend UI & Responsive Design",
    category: "development",
    level: "Beginner",
    duration: "8 Weeks",
    price: "₹4,999",
    description: "Craft sleek mobile-first interfaces, animations, and portfolio-ready landing pages.",
    tags: ["HTML", "CSS Grid", "Flexbox", "JavaScript"]
  }
];

// Internship Data
const internships = [
  {
    title: "Java Full Stack Developer Intern",
    mode: "Hybrid / Remote",
    duration: "15 Days / 1 Month",
    stipend: "Certificate + LoR",
    description: "Work on backend APIs using Java & Spring Boot, database schema design, and frontend integration.",
    tags: ["Java 17", "Spring Boot", "MySQL", "Postman"]
  },
  {
    title: "Web Development Intern",
    mode: "Remote / On-site",
    duration: "1 Month",
    stipend: "Certificate + Project",
    description: "Design, build, and deploy responsive websites with HTML, CSS, JavaScript, and GitHub Pages.",
    tags: ["HTML/CSS", "JavaScript", "GitHub", "Responsive UI"]
  },
  {
    title: "AI & Data Science Intern",
    mode: "Remote",
    duration: "1 - 2 Months",
    stipend: "Certificate + Mentorship",
    description: "Clean real datasets, build ML prediction notebooks, and present analytical dashboards.",
    tags: ["Python", "Pandas", "ML", "Visualization"]
  }
  
];

const coursesGrid = document.getElementById("coursesGrid");
const internshipsGrid = document.getElementById("internshipsGrid");

function renderCourses(filter = "all") {
  coursesGrid.innerHTML = "";
  const filtered = filter === "all" ? courses : courses.filter(c => c.category === filter);

  filtered.forEach(course => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-top">
        <span class="pill">${course.level}</span>
        <span class="duration">${course.duration}</span>
      </div>
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <div class="card-meta">
        ${course.tags.map(t => `<span class="chip">${t}</span>`).join("")}
      </div>
      <div class="card-footer">
        <span class="price">${course.price}</span>
        <button class="btn btn-primary btn-sm" onclick="openApplyModal('COURSE ENROLLMENT', '${course.title}')">Enroll Now</button>
      </div>
    `;
    coursesGrid.appendChild(card);
  });
}

function renderInternships() {
  internshipsGrid.innerHTML = "";
  internships.forEach(intern => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-top">
        <span class="pill">${intern.mode}</span>
        <span class="duration">${intern.duration}</span>
      </div>
      <h3>${intern.title}</h3>
      <p>${intern.description}</p>
      <div class="card-meta">
        ${intern.tags.map(t => `<span class="chip">${t}</span>`).join("")}
      </div>
      <div class="card-footer">
        <span class="price">${intern.stipend}</span>
        <button class="btn btn-outline btn-sm" onclick="openApplyModal('INTERNSHIP APPLICATION', '${intern.title}')">Apply Now</button>
      </div>
    `;
    internshipsGrid.appendChild(card);
  });
}

// Course Filters
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderCourses(btn.dataset.filter);
  });
});

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Login & Sign Up Modal
const loginModal = document.getElementById("loginModal");
const openLoginBtn = document.getElementById("openLoginBtn");
const footerLoginLink = document.getElementById("footerLoginLink");
const closeLoginBtn = document.getElementById("closeLoginBtn");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const newAccountLink = document.getElementById("newAccountLink");

function openLoginModal(e) {
  if (e) e.preventDefault();
  loginModal.classList.add("open");
  if (loginMessage) {
    loginMessage.textContent = "";
    loginMessage.className = "form-message";
  }
}

openLoginBtn.addEventListener("click", openLoginModal);
footerLoginLink.addEventListener("click", openLoginModal);
closeLoginBtn.addEventListener("click", () => loginModal.classList.remove("open"));
loginModal.addEventListener("click", (e) => {
  if (e.target === loginModal) loginModal.classList.remove("open");
});

if (newAccountLink) {
  newAccountLink.addEventListener("click", (e) => {
    e.preventDefault();
    const tabSignup = document.getElementById("tabSignupBtn");
    if (tabSignup) tabSignup.click();
  });
}

// Apply Modal
const applyModal = document.getElementById("applyModal");
const closeApplyBtn = document.getElementById("closeApplyBtn");
const applyForm = document.getElementById("applyForm");
const applyMessage = document.getElementById("applyMessage");

window.openApplyModal = function (tag, title) {
  document.getElementById("applyTypeTag").textContent = tag;
  document.getElementById("applyTitle").textContent = title;
  applyMessage.textContent = "";
  applyMessage.className = "form-message";
  applyModal.classList.add("open");
};

closeApplyBtn.addEventListener("click", () => applyModal.classList.remove("open"));
applyModal.addEventListener("click", (e) => {
  if (e.target === applyModal) applyModal.classList.remove("open");
});

applyForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("applicantName").value.trim();
  applyMessage.textContent = `Thank you, ${name}! Your request has been submitted.`;
  applyMessage.className = "form-message success";
  setTimeout(() => {
    applyModal.classList.remove("open");
    applyForm.reset();
  }, 1400);
});

// Switch between Login and Sign Up tabs
const tabLoginBtn = document.getElementById("tabLoginBtn");
const tabSignupBtn = document.getElementById("tabSignupBtn");
const signupForm = document.getElementById("signupForm");
const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");

if (tabLoginBtn && tabSignupBtn && signupForm) {
  tabLoginBtn.addEventListener("click", () => {
    loginForm.style.display = "block";
    signupForm.style.display = "none";
    tabLoginBtn.classList.replace("btn-outline", "btn-primary");
    tabSignupBtn.classList.replace("btn-primary", "btn-outline");
    authTitle.textContent = "Student Login";
    authSubtitle.textContent = "Access your courses, internship tasks & certificates";
  });

  tabSignupBtn.addEventListener("click", () => {
    loginForm.style.display = "none";
    signupForm.style.display = "block";
    tabSignupBtn.classList.replace("btn-outline", "btn-primary");
    tabLoginBtn.classList.replace("btn-primary", "btn-outline");
    authTitle.textContent = "Create Account";
    authSubtitle.textContent = "Sign up with your email to join AXECODE";
  });
}

// Init
renderCourses();
renderInternships();
