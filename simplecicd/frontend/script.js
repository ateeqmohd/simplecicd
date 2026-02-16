const API_URL = "http://34.229.121.74:5000";

async function fetchMessages() {
  const res = await fetch(`${API_URL}/messages`);
  const data = await res.json();

  const list = document.getElementById("messages");
  list.innerHTML = "";

  data.forEach(msg => {
    const li = document.createElement("li");
    li.innerText = msg.text;
    list.appendChild(li);
  });
}

async function sendMessage() {
  const input = document.getElementById("messageInput");

  if (!input.value) return;

  await fetch(`${API_URL}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: input.value })
  });

  input.value = "";
  fetchMessages();
}

fetchMessages();
