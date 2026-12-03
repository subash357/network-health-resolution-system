
const API_BASE_URL = "https://nhrs-backend.onrender.com";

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

// Submit a network issue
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

checkBackendConnection();
