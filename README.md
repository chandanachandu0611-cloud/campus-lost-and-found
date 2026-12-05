# Campus Lost & Found Portal

A full-stack MERN (`MongoDB`, `Express.js`, `React`, `Node.js`) web application for reporting, searching, filtering, updating, and claiming lost or found items across a college or university campus.

## Live Deployment

- **Frontend (Vercel):** [https://campus-lost-and-found-portal-gray.vercel.app](https://campus-lost-and-found-portal-gray.vercel.app)
- **Backend API (Render):** [https://campus-lost-and-found-9fyt.onrender.com](https://campus-lost-and-found-9fyt.onrender.com)
- **API Health Check:** [https://campus-lost-and-found-9fyt.onrender.com/api/items](https://campus-lost-and-found-9fyt.onrender.com/api/items)

## Features

- **Report Lost or Found Items:** Submit entries with item title, report type (`Lost` or `Found`), category (`Electronics`, `ID & Cards`, `Books & Notes`, `Accessories`, `Other`), campus location, contact details, description, and optional photo.
- **Photo Upload & Live Camera Capture:** Attach an image from device storage or capture a photo directly using the browser camera (`getUserMedia` / file input) with automatic client-side compression.
- **Real-Time Summary Dashboard:** View live counts for Total Reports, Lost Items, Found Items, and Claimed Items.
- **Search & Multi-Filter Controls:** Search across title, description, and campus location while filtering by report type (`Lost` / `Found`), category, and status (`Open` / `Claimed`).
- **Full CRUD & Status Management:** Edit item details, toggle status between `Open` and `Claimed`, or delete resolved entries with persistent MongoDB Atlas storage.

## Tech Stack

- **Frontend:** React (Vite), JavaScript (ES6+), CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose ODM
- **Hosting & Deployment:** Vercel (Frontend), Render (Backend API)

## Screenshots

### Dashboard & Summary Overview
![Campus Lost & Found Dashboard](screenshots/dashboard.png)

### Report Form & Item Card
![Report Form and Item Card](screenshots/item-form-and-card.png)

## Project Structure

```text
campus-lost-and-found/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── api/            # Axios / Fetch API service layer
│   │   ├── components/     # SummaryCards, ItemForm, FilterBar, ItemList, ItemCard
│   │   ├── constants/      # Item categories and filter options
│   │   ├── utils/          # Client-side image compression helpers
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── server/                 # Node.js + Express REST API
│   ├── middleware/         # Error handling middleware
│   ├── models/             # Mongoose Item schema
│   ├── routes/             # /api/items CRUD routes
│   ├── server.js
│   └── package.json
├── screenshots/            # Application UI screenshots
├── .gitignore
└── README.md
```
