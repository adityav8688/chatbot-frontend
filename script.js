const userInput = document.querySelector("#userInput")
const sendBtn = document.querySelector("#sendBtn")
const chatBox = document.querySelector("#chatBox")

let isProcessing = false;

userInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !isProcessing) {
        e.preventDefault();
        sendMsg();
    }
})

sendBtn.addEventListener("click", async () => {
    if (!isProcessing) {
        await sendMsg();
    }
})

async function sendMsg() {
    if (isProcessing) return;
    async function ProcessingMsg(bool) {
        isProcessing = bool;
        userInput.disabled = bool;
        sendBtn.desabled = bool;
    }
    ProcessingMsg(true);

    const input = userInput.value.trim()
    if (input === "") {
        ProcessingMsg(false);
        return;
    }
    addMsg(input, "user");

    let loading = document.createElement("div");
    loading.innerText = "Thinking...";
    loading.classList.add("message", "bot");
    chatBox.appendChild(loading);

    const botResponse = await createChat(input);
    loading.remove();

    await botMsg(botResponse, "bot");
    ProcessingMsg(false);
}

async function createChat(input) {
    try {
        const res = await fetch("https://chatbot-backend-p66p.onrender.com/notes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title: input })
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
    let buffer = "";
    console.log(marked.parse(text));
    for (let i = 0; i < text.length; i++) {
        buffer += text[i];

        // Render every 3 chars (faster)
        if (i % 3 === 0 || i === text.length - 1) {
            msg.innerHTML = marked.parse(buffer);
            chatBox.scrollTop = chatBox.scrollHeight;
        }
        await sleep(10);
    }
}