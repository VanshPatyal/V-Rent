# V-Rent

<div align="center">

  <img src="https://img.shields.io/badge/Frontend-HTML%20%2F%20JS-38bdf8?style=for-the-badge&logo=html5&logoColor=white" alt="Frontend badge" />
  <img src="https://img.shields.io/badge/Backend-C%2B%2B%20Crow-ef4444?style=for-the-badge&logo=c%2B%2B&logoColor=white" alt="Backend badge" />
  <img src="https://img.shields.io/badge/Deploy-GitHub%20Pages-111827?style=for-the-badge&logo=githubactions&logoColor=white" alt="Deploy badge" />
  <img src="https://img.shields.io/badge/License-Demo-green?style=for-the-badge" alt="License badge" />

  <h3>Premium self-drive rental booking and admin operations demo</h3>
</div>

V-Rent is a premium self-drive vehicle rental platform that simulates a modern rental business workflow: customers browse vehicles, submit requests, and get waitlist updates when a car is unavailable; admins manage bookings and view dashboard insights in a demo portal.

It combines a polished frontend experience with a lightweight C++ backend and a database-ready schema so the project can be run locally and understood end-to-end without needing a full production stack.

## Live demo

- GitHub Pages: https://VanshPatyal.github.io/V-Rent/
- Local frontend: [http://localhost:8000/](http://localhost:8000/)
- Local admin portal: [http://localhost:8000/admin.html](http://localhost:8000/admin.html)
- Local backend API: [http://localhost:18080/waitlist](http://localhost:18080/waitlist)

Demo admin credentials:
- Username: `admin`
- Password: `admin123`

## How the app works

1. A user visits the landing page and browses vehicles in the catalog.
2. The frontend collects booking details such as user info, dates, and preferred vehicle.
3. The booking request is sent to the Crow backend over HTTP.
4. The backend checks vehicle availability and either confirms the booking or places the user into the priority waitlist.
5. The admin portal can review the queue, manage vehicle states, and monitor operational data.
6. The project uses demo data and in-memory waitlist logic to simulate real-world rental and queue behavior.

```mermaid
flowchart LR
    User[Customer] --> Frontend[Frontend UI]
    Frontend --> Catalog[Catalog + Booking Form]
    Catalog --> API[Backend API
    Crow + C++]
    API --> Availability[Availability Check]
    Availability --> Confirm[Confirmed Booking]
    Availability --> Waitlist[Priority Waitlist]
    Waitlist --> Admin[Admin Dashboard]
    Admin --> Data[(MySQL-ready schema / demo data)]
```

## System architecture

A static image version is included for viewers that do not render Mermaid.

![V-Rent system architecture](docs/system-architecture.svg)

## Screenshots

These preview cards show the product look-and-feel for the app and admin workspace.

<div align="center">
  <img src="docs/homepage-preview.svg" width="900" alt="V-Rent homepage preview" />
  <img src="docs/admin-preview.svg" width="900" alt="V-Rent admin preview" />
</div>

## Features

### Customer experience
- Premium landing page and vehicle browsing experience
- Booking forms with trip metadata and pricing summary
- Waitlist tracking for unavailable vehicles
- Real-time queue position and estimated wait time
- Responsive, modern interface for a rental brand

### Admin experience
- Secure admin login flow
- Dashboard for bookings, users, reviews, and notifications
- Vehicle monitoring and operational controls
- Demo analytics panel for business insights

### Backend capabilities
- HTTP API built with Crow in C++
- Booking submission route and status handling
- Priority-based queue simulation for demand spikes
- Cool demonstration of data structures in a real application flow

## Tech stack

- Frontend: HTML, CSS, JavaScript, Tailwind CSS
- Backend: C++ with the Crow web framework
- Data layer: MySQL-ready SQL schema and demo inventory logic
- Deployment: GitHub Pages + GitHub Actions

## Repository structure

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
├── docs/
│   ├── admin-preview.svg
│   ├── homepage-preview.svg
│   └── system-architecture.svg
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

## Local development

### 1. Clone the repository

```bash
git clone https://github.com/VanshPatyal/V-Rent.git
cd V-Rent
```

### 2. Run the frontend

```bash
cd frontend
python -m http.server 8000
```

Open any of these in the browser:
- `http://localhost:8000/`
- `http://localhost:8000/admin.html`

### 3. Run the backend

```bash
cd backend
cmake -S . -B build
cmake --build build
./build/backend_server
```

The server runs on port `18080` and provides endpoints such as:
- `GET /waitlist` — all active waitlists
- `GET /waitlist/<car_id>` — one vehicle's queue
- `POST /book` — booking request submission

Example:

```bash
curl http://localhost:18080/waitlist
```

## Database

The project includes a starter SQL schema in `database/schema.sql`.

It is a good base for a future MySQL-backed implementation and defines core rental entities such as users and vehicles.

## Deployment

The GitHub Actions workflow in `.github/workflows/pages.yml` automatically deploys the `frontend/` directory to GitHub Pages when code is pushed to `main`.

## Notes

This project is best understood as a functional demo and learning project. The backend uses in-memory queue logic and mock availability data to represent a realistic rental workflow without requiring a full production database.

## License

This project is provided for educational and demonstration purposes.
