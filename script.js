// =====================
// IMAGE SLIDER
// =====================

let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlides() {
  slides.forEach(slide => {
    slide.classList.remove("active");
  });

  if (slides.length > 0) {
    slides[index].classList.add("active");

    index++;
    if (index >= slides.length) {
      index = 0;
    }
  }
}

setInterval(showSlides, 3000);


// =====================
// MOTIVATIONAL QUOTES
// =====================

const quotes = [
  "💪 Push yourself, because no one else will.",
  "🔥 Small steps every day lead to big results.",
  "🏃 Consistency beats motivation.",
  "🥗 Eat healthy, feel wealthy.",
  "💧 Drink water and stay strong.",
  "🧠 Discipline creates success."
];

function showQuote() {
  let quoteBox = document.getElementById("quote");

  if (quoteBox) {
    let randomIndex = Math.floor(Math.random() * quotes.length);
    quoteBox.innerText = quotes[randomIndex];
  }
}

setInterval(showQuote, 5000);


// =====================
// BMI CALCULATOR
// =====================

function calculateBMI() {
  let height = parseFloat(document.getElementById("height").value);
  let weight = parseFloat(document.getElementById("weight").value);
  let result = document.getElementById("result");

  if (!result) return;

  if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
    result.innerHTML = "⚠ Please enter valid values";
    result.style.color = "black";
    return;
  }

  if (height > 3) {
    height = height / 100;
  }

  let bmi = weight / (height * height);

  let category = "";
  let color = "";

  if (bmi < 18.5) {
    category = "Underweight";
    color = "#3498db";
  } 
  else if (bmi < 25) {
    category = "Healthy";
    color = "#2ecc71";
  } 
  else if (bmi < 30) {
    category = "Overweight";
    color = "#f39c12";
  } 
  else {
    category = "Obese";
    color = "#e74c3c";
  }

  result.innerHTML = `
    BMI: <strong>${bmi.toFixed(2)}</strong><br>
    Category: <strong>${category}</strong>
  `;

  result.style.color = color;
}


// =====================
// 💬 CHAT SYSTEM (ADDED ONLY)
// =====================

function sendMessage() {
  let input = document.getElementById("chatInput");
  let chatBox = document.getElementById("chatBox");

  // if chat not on this page → ignore
  if (!input || !chatBox) return;

  let message = input.value.trim();
  if (message === "") return;

  // user message
  let userMsg = document.createElement("div");
  userMsg.className = "message user";
  userMsg.innerText = message;
  chatBox.appendChild(userMsg);

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  // bot reply
  setTimeout(() => {
    let botMsg = document.createElement("div");
    botMsg.className = "message bot";
    botMsg.innerText = getBotReply(message);

    chatBox.appendChild(botMsg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 800);
}


// simple bot replies
function getBotReply(msg) {
  msg = msg.toLowerCase();

  if (msg.includes("hello")) return "Hi! Welcome to FitTrack 👋";
  if (msg.includes("bmi")) return "You can calculate BMI in the Services page.";
  if (msg.includes("help")) return "I can help you with fitness tips and tools!";
  if (msg.includes("contact")) return "Use the form above to contact us.";

  return "Thanks for your message! 😊";
}