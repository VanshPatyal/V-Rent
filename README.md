# V-Rent

V-Rent is a premium self-drive vehicle rental application with a static frontend and a C++ backend server.

## Contents

- `frontend/` — Static website for browsing vehicles, making bookings, and viewing dashboards.
- `backend/` — C++ Crow backend server and build setup.
- `database/` — SQL schema for the application database.

## Deployment

- The frontend is deployed automatically to GitHub Pages from the `frontend/` directory via `.github/workflows/pages.yml`.
- Once the site is published, it should be available at:

  `https://VanshPatyal.github.io/V-Rent/`

## Local Development

### Frontend
- Open `frontend/index.html` in a browser.
- Admin portal: open `frontend/admin.html`.
- The demo admin credentials are:
  - username: `admin`
  - password: `admin123`

### Backend
- Build from the `backend/` directory using CMake.
