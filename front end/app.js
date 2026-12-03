
const API_BASE_URL = "https://nhrs-backend.onrender.com";

// Check Backend Connection
async function checkBackendConnection() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/health`);

        if (!response.ok) {
            throw new Error("Backend request failed");
        }

        const data = await response.json();

        console.log("Backend Connected!", data);
        showBackendStatus("Backend Connected", "green");

    } catch (error) {
        console.error("Backend Connection Failed:", error);
        showBackendStatus("Backend Disconnected", "red");
    }
}

// Display Small Backend Status Notification
function showBackendStatus(message, color) {
    let status = document.getElementById("backendStatus");

    if (!status) {
        status = document.createElement("div");
        status.id = "backendStatus";
        document.body.appendChild(status);
    }

    status.innerText = message;

    status.style.position = "fixed";
    status.style.bottom = "12px";
    status.style.right = "12px";
    status.style.padding = "6px 10px";
    status.style.fontSize = "11px";
    status.style.fontWeight = "500";
    status.style.background =
        color === "green" ? "#15803d" : "#dc2626";
    status.style.color = "white";
    status.style.borderRadius = "6px";
    status.style.zIndex = "9999";
    status.style.opacity = "0.9";
    status.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)";
}

// Submit a Network Issue
async function submitNetworkIssue(issueType, description, solution = "") {
    try {
        const response = await fetch(`${API_BASE_URL}/api/issues`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                issue_type: issueType,
                description: description,
                solution: solution
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Issue submission failed");
        }

        alert("Network issue submitted successfully!");

        console.log("Saved issue:", result.data);

        return true;

    } catch (error) {
        console.error("Issue Submission Error:", error);

        alert("Unable to submit issue. " + error.message);

        return false;
    }
}

// Start Backend Connection Check
checkBackendConnection();
