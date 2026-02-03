// agent.js
// Handles chat interactions for the Jalsa cultural assistant.

// Reference to DOM elements
const messagesContainer = document.getElementById('messages');
const chatForm = document.getElementById('chatForm');
const messageInput = document.getElementById('messageInput');

// Load cultural knowledge base from local JSON file
// This dataset contains pairs of instructions/questions and their corresponding cultural responses.
let knowledgeBase = [];
fetch('dataset.json')
  .then((res) => res.json())
  .then((data) => {
    knowledgeBase = data;
  })
  .catch((err) => {
    console.error('Failed to load cultural dataset:', err);
  });

// Helper to find a cultural response if the user's input matches a known instruction.
function getCulturalResponse(userInput) {
  // Normalize the user input to compare with instructions.
  const normalized = userInput.trim();
  for (const item of knowledgeBase) {
    // Check for exact match of the instruction. You can enhance this by using startsWith or includes for fuzzy matching.
    if (normalized === item.instruction.trim()) {
      return item.response;
    }
  }
  return null;
}

// Helper to append a message bubble to the chat
function appendMessage(text, sender = 'user') {
  const msg = document.createElement('div');
  msg.classList.add('chat-message');
  msg.classList.add(sender === 'user' ? 'user-message' : 'assistant-message');
  msg.textContent = text;
  messagesContainer.appendChild(msg);
  // scroll to bottom
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Send message to the server and get a response
async function sendMessage(message) {
  appendMessage(message, 'user');
  // Clear input
  messageInput.value = '';
  // Show typing indicator
  appendMessage('جاري التفكير...', 'assistant');

  // First, try to find a cultural response from the knowledge base
  const culturalResponse = getCulturalResponse(message);
  if (culturalResponse) {
    // Remove the typing indicator (last message)
    const typingIndicator = messagesContainer.querySelector('.assistant-message:last-child');
    if (typingIndicator && typingIndicator.textContent === 'جاري التفكير...') {
      messagesContainer.removeChild(typingIndicator);
    }
    appendMessage(culturalResponse, 'assistant');
    return;
  }

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    const data = await response.json();
    // Remove the typing indicator (last message)
    const typingIndicator = messagesContainer.querySelector('.assistant-message:last-child');
    if (typingIndicator && typingIndicator.textContent === 'جاري التفكير...') {
      messagesContainer.removeChild(typingIndicator);
    }
    appendMessage(data.reply, 'assistant');
  } catch (err) {
    console.error(err);
    // Remove typing indicator if present
    const typingIndicator = messagesContainer.querySelector('.assistant-message:last-child');
    if (typingIndicator && typingIndicator.textContent === 'جاري التفكير...') {
      messagesContainer.removeChild(typingIndicator);
    }
    appendMessage('حدث خطأ في الإتصال بالخادم.', 'assistant');
  }
}

// Form submission handler
chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const message = messageInput.value.trim();
  if (message.length > 0) {
    sendMessage(message);
  }
});

// Optional: greet the user on page load
window.addEventListener('load', () => {
  appendMessage('مرحباً! أنا جلسة، مساعدتك الثقافية. كيف يمكنني مساعدتك اليوم؟', 'assistant');
});