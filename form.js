document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  let message = document.getElementById("message");

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  // Validate email
  if (!email.match(emailPattern)) {
    message.textContent = "Invalid email format";
    message.style.color = "red";
    return;
  }

  // Save to localStorage
  let data = JSON.parse(localStorage.getItem("contacts")) || [];
  data.push({ name, email });
  localStorage.setItem("contacts", JSON.stringify(data));

  // Success message
  message.textContent =
    "We just received your info. We will contact you as soon as possible.";

  message.style.color = "green";

  // Reset form
  document.getElementById("contactForm").reset();
});