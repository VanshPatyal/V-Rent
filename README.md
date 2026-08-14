# V-Rent

V-Rent is a premium self-drive vehicle rental platform built as a demo web application for booking vehicles, managing waitlists, and simulating an admin dashboard for a rental business.

It combines a polished static frontend with a lightweight C++ backend so the app can showcase a realistic rental flow without requiring a full production database setup.

## Live Demo

The frontend is deployed through GitHub Pages and is available here:

https://VanshPatyal.github.io/V-Rent/

Local demo links (when the project is running on your machine):
- Frontend: [http://localhost:8000/](http://localhost:8000/)
- Admin portal: [http://localhost:8000/admin.html](http://localhost:8000/admin.html)
- Backend API: [http://localhost:18080/waitlist](http://localhost:18080/waitlist)

Admin login credentials for the demo portal:
- Username: `admin`
- Password: `admin123`

## System Architecture

```mermaid
flowchart LR
    User[Customer / Guest User] --> FE[Frontend (HTML, CSS, JS)]
    FE --> Book[Booking Form and Catalog UI]
    FE --> Admin[Admin Portal]

    Book --> API[Backend API (Crow + C++)]
    Admin --> API

    API --> Queue[Priority Waitlist Engine]
    API --> Rules[Availability Rules]
    API --> Res[Booking Response JSON]

    Queue --> Storage[(In-memory queue state)]
    Rules --> Storage

    subgraph DataLayer[Data Layer]
        DB[(MySQL-ready schema)]
        Mock[(Demo vehicle inventory)]
    end

    API --> Mock
    DB --> API

    FE --> Browser[Browser Localhost: 8000]
    API --> Port[Localhost: 18080]
```

This architecture keeps the customer experience lightweight while simulating real rental booking logic, waitlist prioritization, and admin control in a single demo project.

## Project Overview

V-Rent provides a complete customer journey for a modern mobility startup:
- Browse premium vehicles, SUVs, and bikes
- View pricing and availability
- Submit a booking request
- Handle waitlist logic when a car is already occupied
- Access an admin dashboard to review bookings and operations
- Use demo data to simulate a real rental workflow

## Tech Stack

- Frontend: HTML, CSS, JavaScript, Tailwind CSS
- Backend: C++ with the Crow web framework
- Database: MySQL-compatible schema draft for rental data
- Deployment: GitHub Pages + GitHub Actions

## Repository Structure

```text
V-Rent/
├── .github/
│   └── workflows/
│       └── pages.yml
├── backend/
│   ├── asio/
│   ├── crow/
│   ├── CMakeLists.txt
│   └── main.cpp
├── database/
│   └── schema.sql
├── frontend/
│   ├── admin.html
│   ├── admin.js
│   ├── app.js
│   ├── catalog.html
│   ├── catalog.js
│   ├── dashboard.html
│   ├── dashboard.js
│   ├── index.html
│   ├── proxy.py
│   ├── style.css
│   └── assets/
├── .gitignore
├── README.md
├── TODO.md
└── catalog.js
```

## Features

### Customer-facing experience
- Modern landing page for premium vehicle rentals
- Vehicle catalog and filtering experience
- Booking form with pickup, return, and member details
- Real-time waitlist status for unavailable cars
- Booking summary and pricing details

### Admin experience
- Secure admin login screen
- Dashboard for booking and customer management
- Vehicle availability tracking
- Notifications and review panels
- Demo analytics and operational data

### Backend logic
- C++ HTTP server using Crow
- Booking endpoint for customer submissions
- Waitlist API to track how many users are queued for a car
- Priority-based queue simulation for rental demand

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/VanshPatyal/V-Rent.git
cd V-Rent
```

### 2. Run the frontend locally

A simple local server is recommended so the browser can load assets correctly.

```bash
cd frontend
python -m http.server 8000
```

Then open:
- `http://localhost:8000/` for the landing page
- `http://localhost:8000/admin.html` for the admin panel

### 3. Run the backend locally

The backend is built with CMake:

```bash
cd backend
cmake -S . -B build
cmake --build build
./build/backend_server
```

The server starts on port `18080` and exposes the following endpoints:
- `GET /waitlist` — list all active waitlists
- `GET /waitlist/<car_id>` — check one vehicle's queue
- `POST /book` — submit a booking request

Example:

```bash
curl http://localhost:18080/waitlist
```

## Database

The project includes a starter SQL schema in `database/schema.sql`.

It defines basic rental entities such as users and vehicles, and can be used as a foundation for a real MySQL-backed implementation.

## Deployment

The workflow in `.github/workflows/pages.yml` automatically deploys the `frontend/` folder to GitHub Pages whenever changes are pushed to the `main` branch.

## Notes

This project is structured as a functional demo and learning project. The backend uses in-memory waitlist logic and mock booking availability rules for demonstration purposes, while the SQL schema provides the next step toward integrating a persistent database.

## License

This project is provided for educational and demonstration purposes.
