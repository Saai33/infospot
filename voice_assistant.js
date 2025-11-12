// voice_assistant.js

// 🎙️ Get mic and search buttons
const micBtn = document.getElementById("micBtn");
const searchBtn = document.getElementById("searchBtn");

// 💬 Get chat input and send button (for chatbot)
const userInput = document.getElementById("chatInput");
const sendButton = document.getElementById("sendBtn");
const chatBox = document.getElementById("chatBox");

// 🗨️ Function to display messages
function addMessage(sender, text) {
  if (!chatBox) return; // Avoid error if chatbot not on this page
  const msg = document.createElement("div");
  msg.classList.add("msg", sender);
  msg.innerText = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// 🔊 Voice output function
function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-IN";
  speech.pitch = 1;
  speech.rate = 1;
  speech.volume = 1;
  window.speechSynthesis.speak(speech);
}

// 🧭 Handle navigation commands (for both voice and text)
function handleNavigation(command) {
  command = command.toLowerCase();

  if (command.includes("gst")) {
    speak("Opening GST information page");
    window.location.href = "gst.html";
    return true;
  } else if (command.includes("scheme")) {
    speak("Opening government schemes page");
    window.location.href = "schemes.html";
    return true;
  } else if (command.includes("chatbot")) {
    speak("Opening chatbot page");
    window.location.href = "chatbot.html";
    return true;
  } else if (command.includes("profile")) {
    speak("Opening profile page");
    window.location.href = "profile.html";
    return true;
  } else if (command.includes("home")) {
    speak("Going back to home page");
    window.location.href = "index.html";
    return true;
  }
  return false;
}

// 🎧 Speech recognition setup
if ("webkitSpeechRecognition" in window) {
  const recognition = new webkitSpeechRecognition();
  recognition.continuous = false;
  recognition.lang = "en-IN";
  recognition.interimResults = false;

  recognition.onresult = function (event) {
    const transcript = event.results[0][0].transcript.toLowerCase().trim();
    console.log("🎤 Voice Command:", transcript);
    handleVoiceCommand(transcript);
  };

  recognition.onerror = function (event) {
    console.error("Speech recognition error:", event.error);
  };

  micBtn?.addEventListener("click", () => {
    recognition.start();
    console.log("🎙️ Listening...");
  });

} else {
  console.warn("Speech recognition not supported in this browser.");
}

// 🎙️ Handle voice commands
function handleVoiceCommand(command) {
  if (handleNavigation(command)) return;

  // Otherwise, chatbot will reply
  speak("Sorry, I didn’t understand that command.");
  alert("Sorry, I didn’t understand that command.");
}

// 🔍 Search button logic
searchBtn?.addEventListener("click", function () {
  const query = prompt("Enter what you want to search:");
  if (!query) return;

  const bodyText = document.body.innerText.toLowerCase();
  if (bodyText.includes(query.toLowerCase())) {
    alert(`✅ Found results for "${query}" on this page.`);
  } else {
    alert(`❌ No results found for "${query}".`);
  }
});

// 💬 Chatbot message sending logic
function sendMessage() {
  const userMessage = userInput.value.trim();
  if (userMessage === "") return;

  addMessage("user", userMessage);

  // Check for known keywords
  if (userMessage.toLowerCase().includes("gst")) {
    const botReply =
      "GST stands for Goods and Services Tax. It is an indirect tax in India on goods and services.";
    addMessage("bot", botReply);
    speak(botReply);
    userInput.value = "";
    return;
  }

  // Try navigation
  if (handleNavigation(userMessage)) return;

  // Fallback reply
  const fallback =
    "I'm not sure about that. You can ask me about GST, schemes, or legal rights.";
  addMessage("bot", fallback);
  speak(fallback);
  userInput.value = "";
}

// 🧠 Step 4: Link Send button and Enter key
if (sendButton && userInput) {
  sendButton.addEventListener("click", sendMessage);

  userInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      sendMessage();
    }
  });
}
