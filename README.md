FutureBlink AI Flowchart App
A full-stack MERN application that allows users to interact with AI through a visual flowchart interface, powered by React Flow and OpenRouter. This project was built as a technical task for the FutureBlink Developer Role.

🚀 Live Demo
Frontend (Vercel): https://futureblink-mern-mc1s3dln3-adityapandit93152-8400s-projects.vercel.app

Backend (Render): https://futureblink-mern-app-xyja.onrender.com

✨ Features
Visual Flowchart UI: Built with react-flow for an interactive, draggable node experience.

AI Integration: Uses OpenRouter API to generate intelligent responses from the Mistral model.

Persistent Storage: Interactions are saved to MongoDB Atlas.

Responsive Layout: Custom logic to adjust node positioning based on screen size (Mobile/Desktop).

Environment Agnostic: Configured to work seamlessly on localhost or in production.

🛠️ Tech Stack
Frontend: React, React Flow, Vite

Backend: Node.js, Express.js

Database: MongoDB (Mongoose)

AI Model: Mistral (via OpenRouter)

📦 Installation & Local Setup
1. Clone the Repository

git clone https://github.com/adityapandey001/futureblink-mern-app.git
cd futureblink-mern-app
2. Backend Setup
Navigate to the backend folder: cd backend

Install dependencies: npm install

Create a .env file in the /backend directory and add:

Code snippet
PORT=10000
MONGO_URI=your_mongodb_connection_string
OPENROUTER_API_KEY=your_api_key
AI_MODEL=openrouter/free
Start the server: node server.js

3. Frontend Setup
Navigate to the frontend folder: cd ../frontend

Install dependencies: npm install

Create a .env file in the /frontend directory and add:

Code snippet
VITE_API_URL=http://localhost:5000
Start the app: npm run dev

📂 Project Structure
futureblink-mern-app/
├── backend/
│   ├── models/       # Mongoose Schemas
│   ├── routes/       # API Endpoints
│   └── server.js     # Entry point
└── frontend/
    ├── src/
    │   ├── components/ # Custom Flow Nodes
    │   └── App.jsx    # Flow Logic & API Calls
