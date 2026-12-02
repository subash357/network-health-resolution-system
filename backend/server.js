
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Debug: Log every incoming request
app.use((req, res, next) => {
    console.log("REQUEST:", req.method, req.originalUrl);
    next();
});

// Home route
app.get("/", (req, res) => {
    res.send("NHRS Backend Server is Running!");
});

// Health check API
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        project: "Network Health & Resolution System",
        status: "Running",
        message: "Backend is working successfully!"
    });
});

// Save diagnostic history
app.post("/api/history", (req, res) => {
    const { test, result } = req.body;

    if (!test || !result) {
        return res.status(400).json({
            success: false,
            message: "Test and result are required."
        });
    }

    const sql = `
        INSERT INTO diagnostic_history
        (patient_id, test_name, result, status)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [1, test, result, "Completed"], (err, data) => {
        if (err) {
            console.log("Save Error:", err);
            return res.status(500).json({
                success: false,
                message: "Failed to save diagnostic history."
            });
        }

        res.status(201).json({
            success: true,
            message: "Diagnostic history saved successfully!",
            data: {
                id: data.insertId,
                test,
                result,
                date: new Date().toLocaleString()
            }
        });
    });
});

// Retrieve diagnostic history
app.get("/api/history", (req, res) => {
    const sql = `
        SELECT
            history_id AS id,
            test_name AS test,
            result,
            DATE_FORMAT(created_at, '%d/%m/%Y, %h:%i:%s %p') AS date
        FROM diagnostic_history
        WHERE patient_id = 1
        ORDER BY history_id DESC
    `;

    db.query(sql, (err, data) => {
        if (err) {
            console.log("Retrieve Error:", err);
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve diagnostic history."
            });
        }

        res.json({
            success: true,
            data
        });
    });
});

// Clear diagnostic history
app.delete("/api/history", (req, res) => {
    const sql = "DELETE FROM diagnostic_history WHERE patient_id = 1";

    db.query(sql, (err) => {
        if (err) {
            console.log("Delete Error:", err);
            return res.status(500).json({
                success: false,
                message: "Failed to clear diagnostic history."
            });
        }

        res.json({
            success: true,
            message: "Diagnostic history cleared successfully!"
        });
    });
});

// Save network issue
app.post("/api/issues", (req, res) => {
    const { issue_type, description, solution } = req.body;

    if (
        typeof issue_type !== "string" ||
        !issue_type.trim() ||
        typeof description !== "string" ||
        !description.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Issue type and description are required."
        });
    }

    const sql = `
        INSERT INTO network_issues
        (issue_type, description, solution)
        VALUES (?, ?, ?)
    `;

    db.query(
        sql,
        [
            issue_type.trim(),
            description.trim(),
            typeof solution === "string" ? solution.trim() : null
        ],
        (err, data) => {
            if (err) {
                console.log("Issue Save Error:", err);
                return res.status(500).json({
                    success: false,
                    message: "Failed to save network issue."
                });
            }

            res.status(201).json({
                success: true,
                message: "Network issue saved successfully!",
                issueId: data.insertId,
                status: "Pending"
            });
        }
    );
});

// Retrieve network issues
app.get("/api/issues", (req, res) => {
    const sql = `
        SELECT
            issue_id,
            issue_type,
            description,
            solution,
            status,
            created_at
        FROM network_issues
        ORDER BY issue_id DESC
    `;

    db.query(sql, (err, data) => {
        if (err) {
            console.log("Issue Retrieve Error:", err);
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve network issues."
            });
        }

        res.json({
            success: true,
            data
        });
    });
});

// Update network issue status
app.put("/api/issues/:id/status", (req, res) => {
    console.log("STATUS UPDATE ROUTE REACHED");

    const issueId = Number(req.params.id);
    const { status } = req.body;

    const allowedStatuses = [
        "Pending",
        "In Progress",
        "Resolved",
        "Closed"
    ];

    if (!Number.isInteger(issueId) || issueId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid issue ID."
        });
    }

    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid status. Allowed: Pending, In Progress, Resolved, Closed."
        });
    }

    const sql = `
        UPDATE network_issues
        SET status = ?
        WHERE issue_id = ?
    `;

    db.query(sql, [status, issueId], (err, result) => {
        if (err) {
            console.log("Status Update Error:", err);

            return res.status(500).json({
                success: false,
                message: "Failed to update issue status."
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Issue not found."
            });
        }

        console.log("Issue status updated:", issueId, status);

        res.json({
            success: true,
            message: "Issue status updated successfully!",
            issueId,
            status
        });
    });
});

// Handle unknown routes
app.use((req, res) => {
    console.log("404 HIT:", req.method, req.originalUrl);

    res.status(404).json({
        success: false,
        message: "API route not found",
        method: req.method,
        requestedUrl: req.originalUrl
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`NHRS Server running on port ${PORT}`);
});
