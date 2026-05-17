// Config
const API_URL = "https://7103.api.greenapi.com";
const ID_INSTANCE = "7107622068";
const API_TOKEN_INSTANCE = "d576dfd2f6234b67946927bfdf8b09088ba77a28e57849e685";

// DOM Elements
const inputId = document.getElementById("idInstance");
const inputToken = document.getElementById("apiTokenInstance");
const outputField = document.getElementById("outputField");

const inputPhone = document.getElementById("sendMessagePhone");
const inputText = document.getElementById("sendMessageText");
const inputUrlPhone = document.getElementById("sendUrlPhone");
const inputUrlFile = document.getElementById("sendUrlFile");

// Init inputs
if (inputId && inputToken) {
    inputId.value = ID_INSTANCE;
    inputToken.value = API_TOKEN_INSTANCE;
}

// Helpers
function getCredentials() {
    return {
        id: inputId?.value.trim() || ID_INSTANCE,
        token: inputToken?.value.trim() || API_TOKEN_INSTANCE
    };
}

function log(data) {
    if (!outputField) return;
    if (typeof data === "object") {
        outputField.value = JSON.stringify(data, null, 4);
    } else {
        outputField.value = data;
    }
}

// API Requests
async function getSettings() {
    const { id, token } = getCredentials();
    try {
        const res = await fetch(`${API_URL}/waInstance${id}/getSettings/${token}`);
        const text = await res.text();
        
        // try parse or show raw text
        try {
            log(JSON.parse(text));
        } catch {
            log(text);
        }
    } catch (err) {
        log(`Error: ${err.message}`);
    }
}

async function getStateInstance() {
    const { id, token } = getCredentials();
    try {
        const res = await fetch(`${API_URL}/waInstance${id}/getStateInstance/${token}`);
        const text = await res.text();
        try {
            log(JSON.parse(text));
        } catch {
            log(text);
        }
    } catch (err) {
        log(`Error: ${err.message}`);
    }
}

async function sendMessage() {
    const { id, token } = getCredentials();
    const phone = inputPhone?.value.trim();
    const message = inputText?.value;

    if (!phone || !message) {
        log("Error: phone and message required");
        return;
    }

    try {
        const res = await fetch(`${API_URL}/waInstance${id}/sendMessage/${token}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chatId: `${phone}@c.us`,
                message: message
            })
        });
        const text = await res.text();
        try {
            log(JSON.parse(text));
        } catch {
            log(text);
        }
    } catch (err) {
        log(`Error: ${err.message}`);
    }
}

async function sendFileByUrl() {
    const { id, token } = getCredentials();
    const phone = inputUrlPhone?.value.trim();
    const url = inputUrlFile?.value.trim();

    if (!phone || !url) {
        log("Error: phone and url required");
        return;
    }

    // TODO: add filename extraction logic if needed
    const fileName = url.substring(url.lastIndexOf("/") + 1) || "file";

    try {
        const res = await fetch(`${API_URL}/waInstance${id}/sendFileByUrl/${token}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chatId: `${phone}@c.us`,
                urlFile: url,
                fileName: fileName
            })
        });
        const text = await res.text();
        try {
            log(JSON.parse(text));
        } catch {
            log(text);
        }
    } catch (err) {
        log(`Error: ${err.message}`);
    }
}
