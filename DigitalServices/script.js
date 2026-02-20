// Elements
const chatHeader = document.getElementById('chat-header');
const chatBody = document.getElementById('chat-body');
const chatSend = document.getElementById('chat-send');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');

// Toggle chat window
chatHeader.addEventListener('click', () => {
  chatBody.style.display = chatBody.style.display === 'block' ? 'none' : 'block';
});

// Send chat on click or Enter
chatSend.addEventListener('click', sendChat);
chatInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') sendChat();
});

async function sendChat() {
  const userMessage = chatInput.value.trim();
  if (!userMessage) return;

  // Display user message
  chatMessages.innerHTML += `<div class="chat-user"><b>You:</b> ${userMessage}</div>`;
  chatInput.value = "";
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Call OpenAI API
  try {
    const response = await fetch('YOUR_SERVER_ENDPOINT', {  // Replace with your server URL
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMessage })
    });

    const data = await response.json();
    const botMessage = data.reply || "Sorry, I couldn't understand.";

    chatMessages.innerHTML += `<div class="chat-bot"><b>AI:</b> ${botMessage}</div>`;
    chatMessages.scrollTop = chatMessages.scrollHeight;

  } catch (error) {
    chatMessages.innerHTML += `<div class="chat-bot"><b>AI:</b> Error connecting to AI.</div>`;
    console.error(error);
  }
}