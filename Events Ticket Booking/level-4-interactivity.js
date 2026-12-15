function toggleDetails(button) {
  const card = button.closest(".event-card");
  const details = card.querySelector(".event-details");
  const expanded = details.style.display === "block";
  details.style.display = expanded ? "none" : "block";
  button.textContent = expanded ? "View Details" : "Hide Details";
}

function validateBookingForm(event) {
  event.preventDefault();

  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const eventSelect = document.getElementById("eventSelect");
  const ticketCount = document.getElementById("ticketCount");

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  const tickets = Number(ticketCount.value);

  if (fullName.value.trim().length < 3) {
    alert("Full name must be at least 3 characters.");
    return;
  }

  if (!isEmailValid) {
    alert("Please enter a valid email.");
    return;
  }

  if (!eventSelect.value) {
    alert("Please select an event.");
    return;
  }

  if (!Number.isInteger(tickets) || tickets < 1 || tickets > 10) {
    alert("Tickets must be between 1 and 10.");
    return;
  }

  alert("Booking submitted successfully.");
}

function registerBookingForm() {
  const form = document.getElementById("bookingForm");
  if (form) {
    form.addEventListener("submit", validateBookingForm);
  }
}

registerBookingForm();
