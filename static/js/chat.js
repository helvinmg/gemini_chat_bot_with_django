// Get CSRF token from cookie (required for Django form POST)
function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return decodeURIComponent(parts.pop().split(';').shift());
  }
  return null;
}

const csrftoken = getCookie('csrftoken');

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('chatForm');
  const promptInput = document.getElementById('promptInput');
  const statusText = document.getElementById('statusText');
  const chatWindow = document.getElementById('chatWindow');

  function addMessage(text, className) {
    const item = document.createElement('div');
    item.textContent = text;
    item.className = className;
    chatWindow.appendChild(item);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const prompt = promptInput.value.trim();
    if (!prompt) {
      statusText.textContent = 'Please type something first.';
      return;
    }

    statusText.textContent = 'Sending...';
    addMessage(`You: ${prompt}`, 'message user');

    try {
      const response = await fetch('/chat/', {
        method: 'POST',
        headers: {
          'X-CSRFToken': csrftoken,
          'Content-Type': 'application/x-www-form-urlencoded',
          'Accept': 'application/json',
        },
        body: new URLSearchParams({ prompt }),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();

      if (data.response) {
        addMessage(`Bot: ${data.response}`, 'message bot');
        statusText.textContent = 'Response received.';
      } else if (data.error) {
        addMessage(`Error: ${data.error}`, 'message error');
        statusText.textContent = 'Backend error.';
      } else {
        addMessage('Unexpected response format.', 'message error');
        statusText.textContent = 'Unexpected response.';
      }
    } catch (error) {
      addMessage(`Network error: ${error.message}`, 'message error');
      statusText.textContent = 'Network error.';
    } finally {
      promptInput.value = '';
      promptInput.focus();
    }
  });
});