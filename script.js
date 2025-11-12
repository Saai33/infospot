document.getElementById("userForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let age = document.getElementById("age").value;
  let income = document.getElementById("income").value;
  let occupation = document.getElementById("occupation").value;

  let resultDiv = document.getElementById("results");
  resultDiv.innerHTML = ""; // clear previous results

  let schemes = [];

  // Very basic sample logic
  if (occupation === "Student") {
    schemes.push("National Scholarship Portal – Apply for scholarships.");
    schemes.push("Digital India Internship Programme.");
  }
  if (occupation === "Farmer") {
    schemes.push("PM-KISAN Samman Nidhi Yojana.");
    schemes.push("Kisan Credit Card (KCC) Scheme.");
  }
  if (income === "Below ₹1 Lakh") {
    schemes.push("Ayushman Bharat Health Insurance Scheme.");
  }
  if (age > 60) {
    schemes.push("National Old Age Pension Scheme.");
  }

  if (schemes.length === 0) {
    resultDiv.innerHTML = "<p>No specific schemes found. Please check again later.</p>";
  } else {
    let list = "<ul>";
    schemes.forEach(s => {
      list += `<li>${s}</li>`;
    });
    list += "</ul>";
    resultDiv.innerHTML = list;
  }
});

// GST Guide toggle
document.getElementById("openGST").addEventListener("click", function() {
  const guide = document.getElementById("gstGuide");
  guide.style.display = (guide.style.display === "none") ? "block" : "none";
});
// 🔍 Search Function for Legal Rights
const searchInput = document.getElementById("rightsSearch");
const rightsList = document.getElementById("rightsList");
const rightsItems = rightsList.getElementsByTagName("li");

searchInput.addEventListener("keyup", function () {
  const filter = searchInput.value.toLowerCase();

  for (let i = 0; i < rightsItems.length; i++) {
    let text = rightsItems[i].textContent.toLowerCase();
    rightsItems[i].style.display = text.includes(filter) ? "" : "none";
  }
});
// 🎙️ Voice Assistant - Web Speech API
const voiceBtn = document.getElementById("voiceBtn");
const voiceText = document.getElementById("voiceText");

if ('webkitSpeechRecognition' in window) {
  const recognition = new webkitSpeechRecognition();
  recognition.lang = 'en-IN';
  recognition.continuous = false;
  recognition.interimResults = false;

  voiceBtn.addEventListener("click", () => {
    recognition.start();
    voiceText.textContent = "🎧 Listening... please speak now!";
  });

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.toLowerCase();
    voiceText.textContent = "🗣️ You said: " + transcript;

    // Basic speech understanding
    if (transcript.includes("student")) {
      document.getElementById("occupation").value = "Student";
    } else if (transcript.includes("farmer")) {
      document.getElementById("occupation").value = "Farmer";
    } else if (transcript.includes("retired")) {
      document.getElementById("occupation").value = "Retired";
    } else if (transcript.includes("scheme")) {
      document.getElementById("userForm").dispatchEvent(new Event('submit'));
    } else if (transcript.includes("women") || transcript.includes("law")) {
      document.getElementById("rightsSearch").value = "women";
      document.getElementById("rightsSearch").dispatchEvent(new Event('keyup'));
    }
  };

  recognition.onerror = (err) => {
    voiceText.textContent = "❌ Error: " + err.error;
  };
} else {
  voiceText.textContent = "Speech recognition not supported on this browser 😔";
}
