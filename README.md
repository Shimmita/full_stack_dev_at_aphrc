
### Full Stack Developer – Real-Time Chat Dashboard (30–45 minutes)


## Features
- Past 5 messages
A “typing…” simulation every few seconds
Real-time messages cycling

- Real-time chat updates via WebSocket
- 
- React + Tailwind + React Query (frontend)
- 
- Node.js + Express + WebSocket (backend)


#### ? Overview:

You're tasked with building a mini AI-powered dashboard that simulates real-time chat behavior. It should display messages, simulate typing indicators, and be built using modern frontend + backend stacks.

#### ? Requirements

**Frontend (React.js preferred):**

- Display a scrollable list of recent messages

- Show a "typing..." indicator (e.g., *“Charlie is typing…”*)

- Connect to a simulated WebSocket or SSE for live updates

- Use Tailwind, MUI, or SCSS for styling

- Use React Query or equivalent to avoid redundant API calls


**Backend (Node.js + Express OR Python + FastAPI):**

- GET /api/messages ? returns the 5 most recent messages

- /ws/chat ? simulates a stream of messages or typing events via WebSocket or SSE


**Simulation Behaviors:**

- Show live message updates

- Show/hide typing indicator when "typing" events stream in

- Include a simple input box to simulate sending a message (no backend save required)


#### ? Deliverables

- A GitHub link or zipped folder of the full project

- Short README.md with:

 - Setup instructions

 - How to run backend and frontend

 - How to test real-time behavior



#### ?? Tech Stack

- Frontend: React.js preferred

- Backend: Node.js with Express OR Python with FastAPI

- Optional Tools: React Query, Axios, socket.io or SSE, Tailwind/MUI



#### ? Sample Data

You may simulate using this JSON for the /api/messages endpoint:


json

[

 { "id": 1, "user": "Alice", "message": "Hey team, morning!", "timestamp": "2025-07-29T08:01:00Z" },

 { "id": 2, "user": "Bob", "message": "Morning Alice!", "timestamp": "2025-07-29T08:01:15Z" },

 { "id": 3, "user": "Charlie", "message": "Anyone up for lunch later?", "timestamp": "2025-07-29T08:02:00Z" },

 { "id": 4, "user": "Alice", "message": "Count me in.", "timestamp": "2025-07-29T08:02:10Z" },

 { "id": 5, "user": "Bob", "message": "Same here!", "timestamp": "2025-07-29T08:02:20Z" }

] "


## Setup

### Frontend (REACT)

`cd frontend`

`npm install`

`npm start`
 
### Backend (NODEJS)

`cd backend`

`npm install`

`npm start`

