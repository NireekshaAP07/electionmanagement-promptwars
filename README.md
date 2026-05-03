# KarVote – Karnataka Election Guide

KarVote is an AI-powered civic education web application built to help citizens in Karnataka understand the voting process, register to vote, and stay informed about election deadlines.

## Features
- **Modern Responsive UI**: Built with React and Tailwind CSS featuring a government-style blue/white theme and Dark Mode.
- **AI Chat Assistant**: Integration with OpenAI API to provide personalized step-by-step guidance.
- **Election Lifecycle**: Interactive visual timeline covering the 6 steps of the election process.
- **Voter Knowledge Quiz**: Interactive quiz to test user's knowledge about voting rights.
- **Multilingual Support**: Toggle between English and Kannada (UI strings).
- **Scenario-Based Help**: Quick guidance for common issues like lost Voter IDs or missed deadlines.

## Technology Stack
- **Frontend**: React, Tailwind CSS, Vite, React Router, React-i18next
- **Backend**: Node.js, Express, OpenAI SDK

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher recommended)
- An OpenAI API Key

### Installation
1. Clone the repository or navigate to the project directory:
   ```bash
   cd election
   ```

2. Install all dependencies for root, frontend, and backend:
   ```bash
   npm run install:all
   ```

3. Setup environment variables:
   - Create a `.env` file in the `backend/` directory (you can copy `.env.template`).
   - Add your OpenAI API Key to the `.env` file:
     ```env
     PORT=5000
     OPENAI_API_KEY=your_openai_api_key_here
     ```

### Running the App Locally
Run both the frontend and backend concurrently from the root directory:
```bash
npm run dev
```

- Frontend will run on `http://localhost:5173`
- Backend API will run on `http://localhost:5000`

## Next Steps
- Implement PDF Checklist Generation using `pdfkit`.
- Add real Mock Polling Booth locator with map integration.
- Implement user authentication with Firebase.
