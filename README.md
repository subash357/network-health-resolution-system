# Network Health & Resolution System (NHRS)

**Detect. Diagnose. Resolve.**

NHRS is a full-stack web application designed to monitor network connectivity, identify common network issues, provide troubleshooting solutions, and manage network issue reports.

## Live Demo

- **Frontend:** https://network-health-resolution-system.vercel.app/
- **Backend:** https://nhrs-backend.onrender.com/api/health
- **GitHub Repository:** https://github.com/subash357/network-health-resolution-system

## Features

- **Network Dashboard** – Displays network health score and connection status.
- **Network Status** – Shows browser network information.
- **Network Speed Test** – Measures approximate download speed.
- **Network Diagnostic** – Checks browser online/offline status.
- **Interactive Troubleshooting** – Provides solutions for common network problems.
- **Issue Tracking** – Submit network issues and manage their status.
- **Diagnostic History** – Stores and retrieves diagnostic records.
- **ISP Complaint Report** – Generates and downloads complaint reports.
- **Settings** – Supports dark/light themes and automatic refresh.
- **Backend Connection Status** – Displays backend availability.

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript
- Browser APIs

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- TiDB Cloud (MySQL compatible)

**Tools and Deployment**
- Visual Studio Code
- Git and GitHub
- Vercel (Frontend Hosting)
- Render (Backend Hosting)

## Issue Status Workflow

Pending → In Progress → Resolved → Closed

Issue status updates are stored in the database and remain available after refreshing the website.

## Project Structure

```text
network-health-resolution-system/
│
├── front end/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── package.json
│   └── certs/
│
└── README.md
```

## Running the Backend Locally

1. Install Node.js.
2. Open the backend folder in the terminal.
3. Install dependencies:

```bash
npm install
```

4. Configure your database connection details in a private `.env` file.
5. Start the backend:

```bash
node server.js
```

The local backend runs at `http://localhost:5001` by default.

## Deployment

- Frontend is deployed using Vercel.
- Backend is deployed using Render.
- Database is hosted on TiDB Cloud.

## Important Note

Network speed measurements are approximate browser-based measurements. Network information depends on browser capabilities and support.

## Project Status

Full-stack implementation, deployment, and functional testing completed.

## Author

Subash