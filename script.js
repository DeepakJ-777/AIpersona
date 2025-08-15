let personaPrompt = "It.";
const chatbox = document.getElementById("chatbox");

// Fun fake responses for offline mode
const sampleReplies = [
    "Ah, a fine question indeed! Let me ponder...",
    "In the days of old, such matters were discussed over tea and biscuits.",
    "Ahoy! I reckon the winds favor your journey.",
    "As your wise mentor, I advise caution... and snacks.",
    "That is an excellent point, my friend!"
];

function addMessage(text, sender) {
    let msg = document.createElement("div");
    msg.className = `message ${sender}`;
    msg.innerText = text;
    chatbox.appendChild(msg);
    chatbox.scrollTop = chatbox.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById("userInput");
    let userText = input.value.trim();
    if (!userText) return;
    addMessage(userText, "user");
    input.value = "";

    // Fake AI delay + random response
    setTimeout(() => {
        const randomReply = sampleReplies[Math.floor(Math.random() * sampleReplies.length)];
        addMessage(`${personaPrompt} says: ${randomReply}`, "ai");
    }, 600);
}

document.getElementById("sendBtn").addEventListener("click", sendMessage);
document.getElementById("setPersona").addEventListener("click", () => {
    const persona = document.getElementById("persona").value.trim();
    if (persona) {
        personaPrompt = `The ${persona}`;
        addMessage(`Persona set to: ${persona}`, "ai");
    }
});
document.getElementById("userInput").addEventListener("keypress", e => {
    if (e.key === "Enter") sendMessage();
});
