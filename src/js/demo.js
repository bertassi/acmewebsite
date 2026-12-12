// Simulate a successful submission entirely in the browser; no data is sent.
// The browser validates required fields and email addresses before firing submit.
document.querySelectorAll(".demo-form").forEach((form) => {
  // Enable submission only when this script can intercept it.
  form.querySelector('button[type="submit"]').disabled = false;
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Keep the visitor on this static page.
    form.querySelector(".form-feedback").textContent = form.dataset.message;
    form.reset(); // Clear the sample input after showing the confirmation.
  });
});
