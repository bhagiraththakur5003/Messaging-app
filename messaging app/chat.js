// Dummy messages array
let messages = [
  { text: "Hello!", sender: "received" },
  { text: "Hi there!", sender: "sent" }
];

const messagesDiv = document.getElementById("messages");
const chatWithTitle = document.getElementById("chatWith");

function loadMessages() {
  const savedMessages = JSON.parse(localStorage.getItem(storageKey) || "[]");
  messageBox.innerHTML = "";
  savedMessages.forEach(msg => {
    const p = document.createElement("div");
    p.classList.add("message");
    p.classList.add(msg.sender === user.username ? "sent" : "received");
    p.textContent = `${msg.text}`;
    messageBox.appendChild(p);
  });
  messageBox.scrollTop = messageBox.scrollHeight;
}

function sendMessage() {
  const input = document.getElementById("messageInput");
  const text = input.value.trim();
  if (text === "") return;

  const newMsg = { sender: user.username, text };

  let msgs = JSON.parse(localStorage.getItem(storageKey) || "[]");
  msgs.push(newMsg);
  localStorage.setItem(storageKey, JSON.stringify(msgs));

  const p = document.createElement("div");
  p.classList.add("message", "sent");
  p.textContent = newMsg.text;
  messageBox.appendChild(p);
  input.value = "";
  messageBox.scrollTop = messageBox.scrollHeight;
}

