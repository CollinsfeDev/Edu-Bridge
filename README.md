# EDU-BRIDGE

An accessible learning website for students with disabilities, built with HTML, CSS and vanilla JavaScript.

## Features

- **Accessibility tools:** dark mode, adjustable font size (remembered between visits), text-to-speech, keyboard navigation and ARIA labels
- **Student accounts:** registration, login and a personal profile dashboard
- **Admin panel:** protected dashboard for viewing users and uploading lesson videos with captions
- **Responsive layout** with a mobile menu

## Demo accounts

All data is stored in the browser's `localStorage`. There is no backend yet.

| Role    | Email               | Password   |
| ------- | ------------------- | ---------- |
| Student | demo@edubridge.ng   | demo1234   |
| Admin   | admin@edubridge.ng  | admin123   |

## Running locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Project structure

```
├── index.html, about.html, features.html, contact.html
├── userLogin.html, userReg.html, profile.html   # student pages
├── admin.html, adminDashboard.html              # admin pages
├── css style/                                    # stylesheets
└── js/                                           # page scripts
```

## Roadmap

- Replace `localStorage` auth with a real backend (Python/FastAPI + SQL database) and hashed passwords
- Store uploaded videos on a server instead of in the browser
- Add automated accessibility testing (axe / Lighthouse)
