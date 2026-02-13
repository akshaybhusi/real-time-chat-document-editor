const editor = document.getElementById("editor");
const typingStatus = document.getElementById("typing");
const savedStatus = document.getElementById("saved");

const channel = new BroadcastChannel("advanced-collab");

// Load saved content
editor.value = localStorage.getItem("doc") || "";

// Typing animation
let typingTimeout;

// Send updates
editor.addEventListener("input", () => {
  typingStatus.innerText = "Typing...";
  savedStatus.classList.remove("show");

  clearTimeout(typingTimeout);

  const content = editor.value;
  localStorage.setItem("doc", content);
  channel.postMessage(content);

  typingTimeout = setTimeout(() => {
    typingStatus.innerText = "Idle";
    savedStatus.classList.add("show");
  }, 800);
});

// Receive updates
channel.onmessage = (event) => {
  editor.value = event.data;
};
