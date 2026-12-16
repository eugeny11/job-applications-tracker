# Job Applications Tracker

A responsive React application for managing job applications, tracking recruitment stages and organizing job search activity through a centralized dashboard.

**Live Demo:** [Open Job Applications Tracker](https://job-application-tracker-chi-seven.vercel.app/)

## Preview

![Job Applications Tracker](./dashboard.png)

## Features

- Create, edit and delete application records.
- Form validation and error handling.
- Application status management.
- Dynamic dashboard statistics.
- Search by company or position.
- Filtering by application status.
- Sorting by date and company name.
- Persistent browser storage.
- JSON and CSV export.
- Deletion confirmation and toast notifications.
- Responsive desktop and mobile interface.

## Technology Stack

- React 19
- JavaScript (ES6+)
- React Hooks
- CSS3
- Vite
- localStorage API
- Blob and URL APIs

## Application Workflow

1. Create an application record with company, position, status and application date.
2. Add optional employment type, location and notes.
3. Update application details as the recruitment process progresses.
4. Search, filter and sort saved applications.
5. Monitor application statistics.
6. Export records to JSON or CSV.

## Implementation Highlights

- Component-based frontend architecture.
- Controlled forms and input validation.
- Immutable state updates for CRUD operations.
- Custom `useLocalStorage` hook.
- Derived statistics and filtered collections.
- Unique record identifiers using `crypto.randomUUID()`.
- Client-side file generation and download.
- Notification timers with cleanup.

## Project Structure

```text
src/
├── components/
│   ├── ApplicationCard.jsx
│   ├── ApplicationForm.jsx
│   ├── ApplicationList.jsx
│   ├── ApplicationsPanelHeader.jsx
│   ├── ConfirmModal.jsx
│   ├── DashboardHero.jsx
│   └── StatsGrid.jsx
├── constants/
│   └── statusLabels.js
├── hooks/
│   └── useLocalStorage.js
├── utils/
│   └── formatDate.js
├── App.jsx
├── index.css
└── main.jsx
```

## Local Installation

```bash
git clone https://github.com/eugeny11/job-applications-tracker.git
cd job-applications-tracker
npm ci
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

Production files are generated in the `dist` directory.

## Data Storage and Privacy

Application records are stored locally in the browser. No backend, external database or authentication service is required.

Data is not synchronized across devices. Clearing browser storage removes saved records. JSON and CSV exports allow users to download their application data.

## Project Limitations

This project is a standalone frontend application.

Server-side persistence, user authentication, data import and multi-device synchronization are not implemented.

## Portfolio Context

The project demonstrates practical frontend business logic, CRUD operations, component composition, reusable hooks and browser-based data management.

## Author

Eugeny Yakovlev — Nemeton Web Portals

Originally developed in 2026.
