# Web Security

A full-stack URL security checker that scans links using **Google Web Risk** and **VirusTotal**, stores scan history in **MongoDB**, and supports user authentication with JWT cookies.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended) & npm
- A MongoDB database (`MONGO_URI`)
- A Google Web Risk API key (`GOOGLE_API`)
- A VirusTotal API key (`VIRUSTOTAL_API`)

## Setup

### 1. Install dependencies

Install backend dependencies from the project root:

```bash
npm install
```

Install frontend dependencies:

```bash
cd frontend
npm install
```

### 2. Configure environment variables

Copy `.env-example` to `.env` in the project root and fill in your values:

```env
PORT=5050
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
GOOGLE_API=your_google_webrisk_api_key
VIRUSTOTAL_API=your_virustotal_api_key
```

> **Note:** The frontend is configured to call `http://localhost:5050/api`, and CORS on the server allows `http://localhost:5173`. Keep `PORT=5050` for local development.

## Running Locally (Development)

Open **two terminals**:

**Terminal 1 — Backend (`http://localhost:5050`):**

```bash
npm run dev
```

**Terminal 2 — Frontend (`http://localhost:5173`):**

```bash
cd frontend
npm run dev
```

Then open `http://localhost:5173` in your browser.

## Production Build

Build the React frontend into `frontend/dist` (served automatically by Express):

```bash
cd frontend
npm run build
```

Then start the server from the project root:

```bash
node Server/server.js
```

## Project Structure

```text
Web-Security/
├── Server/          # Express backend (routes, controllers, MongoDB schemas)
├── frontend/        # React + Vite frontend
├── .env-example     # Template for required environment variables
└── package.json     # Root backend dependencies and scripts
```

