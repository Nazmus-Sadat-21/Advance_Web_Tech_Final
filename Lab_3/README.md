# Lab 3 — Global State with Context & Form Validation

Extends **Lab 2** (Student Dashboard) by adding global state management and a validated registration form.

## What’s included
- **ThemeContext** (`src/context/ThemeContext.jsx`) — light/dark theme via `createContext`/`useContext`, toggled from the header, persisted to `localStorage`.
- **StudentContext** (`src/context/StudentContext.jsx`) — global students, search query, sort preference, and favorites. Persists students/favorites to `localStorage` and rehydrates on load.
- **Refactor** — `SearchBar`, `SortControls`, and `StudentCard` consume context directly (no prop drilling).
- **AddStudentForm** (`src/components/AddStudentForm.jsx`) — validated fields (name required, numeric unique ID, required major, GPA 0–4.0, comma-separated courses) with inline errors.
- **Submission flow** — adds to context instantly, resets form, shows a success notice that auto-dismisses after 3s (`useEffect`).
- **Remove student** — remove button on each card updates context and persisted storage.

## Run
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```
