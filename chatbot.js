document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("chatInput");
  const sendBtn = document.getElementById("sendBtn");
  const chatBox = document.getElementById("chatBox");
  const backBtn = document.getElementById("backBtn");
  const micBtn = document.getElementById("micBtn");
  const clearBtn = document.getElementById("clearBtn");

  // 🔊 Speak function
  function speak(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = 1;
    window.speechSynthesis.speak(speech);
  }

  // 💬 Add message
  function addMessage(sender, text) {
    const msg = document.createElement("div");
    msg.classList.add("bubble", sender);
    msg.textContent = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  // 🤖 Reply logic
  function chatbotReply(message) {
    message = message.toLowerCase();
    let reply = "";

    // 👉 Navigation commands
    if (message.includes("profile")) {
      reply = "Redirecting you to your profile page...";
      addMessage("bot", reply);
      speak(reply);
      setTimeout(() => (window.location.href = "profile.html"), 1500);
      return;
    }
    if (message.includes("scheme")) {
      reply = "Opening Government Schemes...";
      addMessage("bot", reply);
      speak(reply);
      setTimeout(() => (window.location.href = "schemes.html"), 1500);
      return;
    }
    if (message.includes("gst")) {
      reply = "GST means Goods and Services Tax — India’s indirect tax.";
      addMessage("bot", reply);
      speak(reply);
      setTimeout(() => (window.location.href = "gst.html"), 1500);
      return;
    }
    if (message.includes("legal") || message.includes("law")) {
      reply = "Opening Legal Rights and Law Library...";
      addMessage("bot", reply);
      speak(reply);
      setTimeout(() => (window.location.href = "legal.html"), 1500);
      return;
    }

    // 💬 Smart replies
    if (["hi", "hello", "hey"].some(w => message.includes(w))) {
      reply = "Hello there! 👋 How can I help you today?";
    } else if (message.includes("how are you")) {
      reply = "I'm doing great! Thanks for asking. How about you?";
    } else if (message.includes("help")) {
      reply = "You can ask about GST, Schemes, Legal Rights or navigate to pages.";
    } else if (message.includes("bye")) {
      reply = "Goodbye! 👋 Have a wonderful day!";
    } else {
      reply = "Sorry, I didn’t understand that. Try asking about GST or Schemes!";
    }

    addMessage("bot", reply);
    speak(reply);
  }

  // ✉️ Send message
  function sendMessage() {
    const msg = input.value.trim();
    if (!msg) return;
    addMessage("user", msg);
    chatbotReply(msg);
    input.value = "";
  }

  sendBtn.addEventListener("click", sendMessage);
  input.addEventListener("keypress", e => {
    if (e.key === "Enter") sendMessage();
  });

  // 🧹 Clear chat
  clearBtn.addEventListener("click", () => {
    chatBox.innerHTML = "";
    speak("Chat cleared.");
  });

  // 🔙 Back to profile
  backBtn.addEventListener("click", () => {
    window.location.href = "profile.html";
  });

  // 🎙️ Voice recognition
  if ("webkitSpeechRecognition" in window) {
    const recognition = new webkitSpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;

    recognition.onresult = function (event) {
      const transcript = event.results[0][0].transcript;
      input.value = transcript;
      sendMessage();
    };

    micBtn.addEventListener("click", () => recognition.start());
  }
});
