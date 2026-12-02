
const backendURL = "http://localhost:5001/api/health";

async function checkBackendConnection() {
    try {
        const response = await fetch(backendURL);

        if (!response.ok) {
            throw new Error("Backend request failed");
        }

        const data = await response.json();

        console.log("Backend Connected!");
        console.log(data);

        showBackendStatus("Backend Connected", "green");

    } catch (error) {
        console.log("Backend Connection Failed:", error);

        showBackendStatus("Backend Disconnected", "red");
    }
}

function showBackendStatus(message, color) {
    let status = document.getElementById("backendStatus");

    if (!status) {
        status = document.createElement("div");
        status.id = "backendStatus";
        document.body.appendChild(status);
    }

    status.innerText = message;
    status.style.position = "fixed";
    status.style.bottom = "15px";
    status.style.right = "15px";
    status.style.padding = "12px 18px";
    status.style.background = color;
    status.style.color = "white";
    status.style.borderRadius = "8px";
    status.style.zIndex = "9999";
}

checkBackendConnection();
