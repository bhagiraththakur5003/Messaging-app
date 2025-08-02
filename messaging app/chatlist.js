// Dummy chat data for demo
const chats = [
  { id: 1, name: "Alice", lastMessage: "Hey! How are you?" },
  { id: 2, name: "Bob", lastMessage: "Are we meeting tomorrow?" },
  { id: 3, name: "Charlie", lastMessage: "Check out this photo!" }
];

function loadChats() {
  const chatList = document.getElementById("chatList");
  chatList.innerHTML = "";

  chats.forEach(chat => {
    const li = document.createElement("li");
    li.textContent = `${chat.name}: ${chat.lastMessage}`;
    li.onclick = () => openChat(chat.id, chat.name);
    chatList.appendChild(li);
  });
}

function openChat(chatId, chatName) {
  alert(`Open chat with ${chatName} (ID: ${chatId})`);
  // Later: Navigate to chat screen with this contact
}

function logout() {
  alert("Logging out...");
  window.location.href = "index.html";
}

// Load chats when page loads
window.onload = loadChats;
