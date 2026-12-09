# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# Project Form — Creative Agency Portfolio SPA

A modern, responsive Single Page Application (SPA) built with **React** and **Vite** that enables a creative agency to showcase past work, filter projects in real time, and dynamically publish new case studies.

## Features

- **Dynamic Project Showcase:** Responsive CSS Grid layout displaying project imagery, client names, category badges, and case study summaries.
- **Real-Time Search & Category Filtering:** Instant filtering across project titles, client names, descriptions, and category pills (`All`, `Web Development`, `UI/UX Design`, `Branding`).
- **Interactive Project Submission Form:** Add new projects dynamically with automatic fallback imagery if no URL is supplied.
- **Case Study Detail Modal:** Clicking any project card opens an accessible modal view displaying the full project overview and client details.
- **Client-Side Persistence:** Syncs newly added projects to `localStorage` so updates survive page reloads.
- **Automated Test Suite:** Unit and integration tests built with **Vitest** and **React Testing Library**.

---

## Component Architecture & State Flow

```text
App (Owns projects, searchQuery, selectedCategory, activeProject state)
├── Header (Displays agency branding)
├── ProjectForm (Manages local form inputs; passes new project up via onAddProject)
├── SearchBar (Controls search input & category filter pills via props)
├── ProjectList (Renders filtered project grid or empty state)
│   └── ProjectCard (Displays card preview; triggers modal via onSelect)
└── ProjectModal (Displays expanded project details; closes via onClose)
```

---

## Tech Stack

- **Frontend:** React 19, Vite
- **Styling:** Custom CSS3 (CSS Grid, Flexbox, CSS Variables, responsive media queries)
- **Testing:** Vitest, React Testing Library, `jsdom`

---

## Setup & Usage Instructions

### 1. Clone the Repository
```bash
git clone <your-github-repository-url>
cd creative-portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```
Open **`http://localhost:5173/`** in your browser to view the application.

### 4. Run Automated Tests
```bash
npx vitest run
```

---

## Project Structure

```text
creative-portfolio/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectForm.jsx
│   │   ├── ProjectList.jsx
│   │   ├── ProjectModal.jsx
│   │   └── SearchBar.jsx
│   ├── styles/
│   │   └── App.css
│   ├── tests/
│   │   └── App.test.jsx
│   ├── App.jsx
│   └── main.jsx
├── vite.config.js
├── package.json
└── README.md
```

---

## Known Limitations & Future Improvements

- **Browser-Only Storage:** Portfolio updates are stored in `localStorage` on the user's browser rather than a shared database. Connecting a REST API or Firebase backend is planned for multi-user publishing.
- **Image Hosting:** Currently accepts external image URLs rather than direct file uploads.
- **Edit/Delete Actions:** Future iterations will add controls to edit existing case studies or remove outdated projects.
