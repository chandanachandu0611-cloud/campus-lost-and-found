# Campus Lost & Found Portal

<<<<<<< HEAD
A full-stack MERN (MongoDB, Express, React, Node.js) web application for reporting, searching, filtering, updating, and resolving lost and found items across a college or university campus.

## Features

- **Live Summary Dashboard**: Displays total, lost, found, and claimed item counts across the campus portal.
- **Create & Edit Reports**: Submit new Lost or Found item reports or edit existing entries with client-side validation and inline feedback alerts.
- **Search & Multi-Filter Discovery**: Filter listings by keyword (`search` across title, description, location, and category), `type` (`Lost` / `Found`), `category`, and `status` (`Open` / `Claimed`).
- **One-Click Status Management**: Toggle items between `Open` and `Claimed` (**Mark Claimed** / **Reopen**) or delete resolved listings.
- **Responsive UI**: Clean layout optimized for desktop, tablet, and mobile viewports.

## Tech Stack

- **Frontend**: React, Vite, Axios, Modern CSS
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB / MongoDB Atlas
=======
A full-stack MERN (MongoDB, Express.js, React, Node.js) web application for reporting, searching, filtering, updating, and claiming lost or found items across campus, complete with optional photo upload and live camera capture.

## Features

- **Report Lost or Found Items:** Create entries with item title, report type (`Lost` or `Found`), category (`Electronics`, `ID & Cards`, `Books & Notes`, `Accessories`, `Other`), campus location, contact details, description, and an optional photo.
- **Photo Upload & Camera Capture:** Upload an image from your device or capture a photo live with your camera, automatically resized on the client via HTML5 `<canvas>` for fast storage and loading.
- **Search & Multi-Filter Feed:** Search items by title, description, or location, and filter by report type, category, or status (`Open` / `Claimed`).
- **Status & Record Management:** Edit existing reports, toggle items between `Open` and `Claimed`, and delete entries with real-time summary counters (`Total Reports`, `Lost Items`, `Found Items`, `Claimed`).

## Tech Stack

- **Frontend:** React (Vite), Axios, JavaScript, CSS
- **Backend:** Node.js, Express.js, Mongoose, dotenv, cors
- **Database:** MongoDB Atlas
>>>>>>> 79ecac9b69524421f0cf3228ca542ff5b0acb0aa

## Project Structure

```text
campus-lost-and-found/
<<<<<<< HEAD
├── client/                  # Vite + React frontend
│   ├── src/
│   │   ├── api/             # Axios API client
│   │   ├── components/      # Reusable UI components
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                  # Express + Mongoose backend
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── models/
│   │   └── Item.js
│   ├── routes/
│   │   └── items.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v18+ recommended)
- npm
- A MongoDB Atlas cluster or local MongoDB instance

### 1. Backend Setup (`server/`)

```bash
cd server
npm install
cp .env.example .env
```

Update `server/.env` with your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
```

Start the backend server:

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The API server will run at `http://localhost:5000`.

### 2. Frontend Setup (`client/`)

```bash
cd client
npm install
cp .env.example .env
```

Verify `client/.env` points to your backend API:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the Vite development server:

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | API health check |
| `GET` | `/api/items` | List items (`?search=`, `?type=`, `?category=`, `?status=`, sorted newest first) |
| `GET` | `/api/items/stats` | Retrieve summary counts (`total`, `lost`, `found`, `claimed`) |
| `GET` | `/api/items/:id` | Get a single item by ID (`400` invalid ID, `404` not found) |
| `POST` | `/api/items` | Create a new lost or found item (`201 Created`) |
| `PUT` | `/api/items/:id` | Update item fields or status (`200 OK`) |
| `DELETE` | `/api/items/:id` | Delete an item (`200 OK` or `404`) |

## Deployment

- **Frontend URL**: _[Add deployed frontend URL here]_
- **Backend API URL**: _[Add deployed backend URL here]_

## Screenshots

- _[Add Portal Dashboard Screenshot here]_
- _[Add Create / Edit Item Form Screenshot here]_
=======
├── client/          # Vite + React frontend
├── server/          # Node.js + Express + Mongoose REST API
├── screenshots/     # Project UI screenshots
├── .gitignore
└── README.md
>>>>>>> 79ecac9b69524421f0cf3228ca542ff5b0acb0aa
