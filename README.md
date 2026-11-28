# Campus Lost & Found Portal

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

## Project Structure

```text
campus-lost-and-found/
├── client/          # Vite + React frontend
├── server/          # Node.js + Express + Mongoose REST API
├── screenshots/     # Project UI screenshots
├── .gitignore
└── README.md
