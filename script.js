const userInput = document.querySelector("#userInput")
const sendBtn = document.querySelector("#sendBtn")
const chatBox = document.querySelector("#chatBox")

userInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        sendMsg();
    }
})

sendBtn.addEventListener("click", () => {
    sendMsg();
})

async function sendMsg() {
    const input = userInput.value.trim()
    if (input === "") return;
    addMsg(input, "user");

    let loading = document.createElement("div");
    loading.innerText = "Thinking...";
    loading.classList.add("message","bot");
    chatBox.appendChild(loading);

    const botResponse = await createChat(input);
    loading.remove();

    botMsg(botResponse, "bot");
}

async function createChat(input) {
    try {
        const res = await fetch("https://chatbot-backend-p66p.onrender.com/notes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title: input})
        });
        const data = await res.json();
        return data.content;
    } catch (error) {
        console.error("Fetch Failed: ", error)
    }
}

async function addMsg(text, type) {
    let msg = document.createElement("div");

    msg.innerText = text;
    msg.classList.add("message", type);
    chatBox.appendChild(msg);

    userInput.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}

async function botMsg(text, type) {
    let msg = document.createElement("div");
    msg.classList.add("message", type);
    chatBox.appendChild(msg)

    for (let char of text) {
        msg.textContent += char;
        await sleep(10);
    }
}