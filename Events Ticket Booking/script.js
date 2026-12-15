const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const authButtons = document.getElementById("authButtons");
const authButtonsHero = document.getElementById("authButtonsHero");
const modalOverlay = document.getElementById("modalOverlay");
const authModal = document.getElementById("authModal");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const authForm = document.getElementById("authForm");
const authName = document.getElementById("authName");
const labelName = document.getElementById("labelName");
const authEmail = document.getElementById("authEmail");
const authPassword = document.getElementById("authPassword");
const authError = document.getElementById("authError");
const authSubmit = document.getElementById("authSubmit");
const switchText = document.getElementById("switchText");
const btnSwitch = document.getElementById("btnSwitch");

let currentUser = null;

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const spans = hamburger.querySelectorAll("span");
  if (navLinks.classList.contains("open")) {
    spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
  } else {
    spans.forEach((span) => {
      span.style.transform = "";
      span.style.opacity = "";
    });
  }
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.querySelectorAll("span").forEach((span) => {
      span.style.transform = "";
      span.style.opacity = "";
    });
  });
});

function initAuth() {
  const storedUser = localStorage.getItem("currentUser");
  if (storedUser) {
    currentUser = JSON.parse(storedUser);
  }
  updateAuthUI();
}

function updateAuthUI() {
  if (currentUser) {
    authButtons.innerHTML = `
      <div class="profile-dropdown">
        <button class="profile-btn" id="profileBtn">
          <span class="user-info">Hi, ${currentUser.name}</span>
          <span class="dropdown-arrow">▼</span>
        </button>
        <div class="dropdown-menu" id="dropdownMenu">
          <button class="btn-logout" id="btnLogout">Logout</button>
        </div>
      </div>
    `;
    authButtonsHero.innerHTML = ``;
    document.getElementById("btnLogout").addEventListener("click", logout);
    document.getElementById("profileBtn").addEventListener("click", toggleDropdown);
  } else {
    authButtons.innerHTML = ``;
    authButtonsHero.innerHTML = `
      <button class="btn-auth btn-register" id="btnRegister">Register</button>
    `;
    document.getElementById("btnRegister").addEventListener("click", openModal);
  }
}

function toggleDropdown() {
  const dropdownMenu = document.getElementById("dropdownMenu");
  if (dropdownMenu) {
    dropdownMenu.classList.toggle("show");
  }
}

document.addEventListener("click", (e) => {
  const dropdown = document.querySelector(".profile-dropdown");
  if (dropdown && !dropdown.contains(e.target)) {
    const dropdownMenu = document.getElementById("dropdownMenu");
    if (dropdownMenu) {
      dropdownMenu.classList.remove("show");
    }
  }
});

function openModal() {
  modalTitle.textContent = "Register";
  authSubmit.textContent = "Register";
  switchText.style.display = "none";
  btnSwitch.style.display = "none";
  authName.style.display = "block";
  labelName.style.display = "block";
  authError.textContent = "";
  authForm.reset();
  modalOverlay.style.display = "block";
  authModal.style.display = "block";
}

function closeModal() {
  modalOverlay.style.display = "none";
  authModal.style.display = "none";
}

function getUsers() {
  const users = localStorage.getItem("users");
  return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function register(name, email, password) {
  const users = getUsers();
  if (users.find(u => u.email === email)) {
    return { success: false, message: "Email already registered!" };
  }
  const newUser = { name, email, password };
  users.push(newUser);
  saveUsers(users);
  return { success: true, user: newUser };
}

function logout() {
  currentUser = null;
  localStorage.removeItem("currentUser");
  updateAuthUI();
}

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", closeModal);

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  authError.textContent = "";
  if (!authName.value.trim()) {
    authError.textContent = "Please enter your name!";
    return;
  }
  const result = register(authName.value.trim(), authEmail.value, authPassword.value);
  if (result.success) {
    currentUser = result.user;
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    updateAuthUI();
    closeModal();
  } else {
    authError.textContent = result.message;
  }
});

function bookTicket(button, eventName) {
  if (!currentUser) {
    openModal();
    return;
  }
  
  if (button.classList.contains("booked")) return;
  button.textContent = "Booked!";
  button.classList.add("booked");

  const select = document.getElementById("eventSelect");
  for (let index = 0; index < select.options.length; index++) {
    if (select.options[index].text === eventName) {
      select.selectedIndex = index;
      break;
    }
  }

  setTimeout(() => {
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  }, 350);
}

function toggleDetails(button) {
  const card = button.closest(".event-card");
  const details = card.querySelector(".event-details");
  const isOpen = details.style.display === "block";
  details.style.display = isOpen ? "none" : "block";
  button.textContent = isOpen ? "View Details v" : "Hide Details ^";
}

document.getElementById("bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();
  
  if (!currentUser) {
    openModal();
    return;
  }

  const name = document.getElementById("fullName");
  const email = document.getElementById("email");
  const eventSelect = document.getElementById("eventSelect");
  const tickets = document.getElementById("ticketCount");
  let valid = true;

  ["fullName", "email", "eventSelect", "ticketCount"].forEach((id) => {
    const input = document.getElementById(id);
    if (input) input.classList.remove("error");
  });
  ["err-name", "err-email", "err-event", "err-tickets"].forEach((id) => {
    document.getElementById(id).textContent = "";
  });

  if (!name.value.trim()) {
    showError(name, "err-name", "Please enter your full name.");
    valid = false;
  } else if (name.value.trim().length < 3) {
    showError(name, "err-name", "Name must be at least 3 characters.");
    valid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim()) {
    showError(email, "err-email", "Please enter your email address.");
    valid = false;
  } else if (!emailRegex.test(email.value)) {
    showError(email, "err-email", "Enter a valid email.");
    valid = false;
  }

  if (!eventSelect.value) {
    showError(eventSelect, "err-event", "Please select an event.");
    valid = false;
  }

  const ticketCount = parseInt(tickets.value, 10);
  if (!tickets.value) {
    showError(tickets, "err-tickets", "Please enter number of tickets.");
    valid = false;
  } else if (isNaN(ticketCount) || ticketCount < 1 || ticketCount > 10) {
    showError(tickets, "err-tickets", "Tickets must be between 1 and 10.");
    valid = false;
  }

  if (!valid) return;

  document.getElementById("bookingForm").style.display = "none";
  const successMsg = document.getElementById("successMsg");
  const successDetails = document.getElementById("successDetails");
  successDetails.textContent =
    `${ticketCount} ticket${ticketCount > 1 ? "s" : ""} for "${eventSelect.options[eventSelect.selectedIndex].text}" confirmed for ${name.value.trim()}. A confirmation will be sent to ${email.value.trim()}.`;
  successMsg.style.display = "block";
});

function showError(inputElement, errorId, message) {
  inputElement.classList.add("error");
  document.getElementById(errorId).textContent = message;
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      entry.target.style.animationDelay = `${index * 0.08}s`;
      entry.target.style.animationName = "fadeUp";
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".event-card").forEach((card) => {
  card.style.opacity = "0";
  card.style.animationFillMode = "forwards";
  card.style.animationDuration = "0.6s";
  card.style.animationTimingFunction = "ease";
  observer.observe(card);
});

window.addEventListener("scroll", () => {
  const header = document.querySelector(".site-header");
  header.style.boxShadow = window.scrollY > 20 ? "0 4px 24px rgba(0,0,0,0.4)" : "none";
});

initAuth();
