# Northstar — Student Dashboard

Lab 01 for **Advanced Web Technology**. A static student dashboard built with React functional components, reusable props, PropTypes validation, and a custom CSS design system.

![React](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-custom%20design%20system-146c59?style=flat-square)

## Overview

Northstar is a responsive dashboard shell for an academic advisor. It presents a cohort overview, reusable learner cards, course health, and a weekly insight panel — all rendered from static data with a consistent visual system.

## Lab requirements covered

| Requirement | Implementation |
| --- | --- |
| `StudentCard` with `name`, `id`, `avatar`, `gpa`, `major` | `src/components/StudentCard.jsx` — six cards rendered from `src/data/students.js` |
| `CourseTag` with `courseName` and `color` | `src/components/CourseTag.jsx` — used inside every student card |
| `StatBadge` label/value pair reused twice | `src/components/StatBadge.jsx` — used in the cohort overview and inside each student card |
| `DashboardHeader` with title, tagline, navigation | `src/components/DashboardHeader.jsx` |
| Custom CSS with at least five variables | `src/styles/global.css` defines color, typography, spacing, radius, and shadow tokens |
| App composition and PropTypes | `src/App.jsx` owns the data flow; every reusable component declares `propTypes` |

## Components

### `StudentCard`

Displays a learner's avatar, identity, standing, GPA, earned credits, enrolled courses, degree progress, and profile action.

```jsx
<StudentCard
  name="Amara Okafor"
  id="STU-2481"
  avatar="/avatars/amara.svg"
  gpa={3.9}
  major="Computer Science"
  credits={96}
  progress={78}
  standing="Dean's list"
  standingTone="success"
  courses={[
    { courseName: 'Data Structures', color: 'mint' },
    { courseName: 'Algorithms', color: 'sky' },
  ]}
/>
```

### `CourseTag`

A small color-coded course pill. Supported colors: `mint`, `sky`, `peach`, `lilac`, `rose`, `sand`, and `slate`.

### `StatBadge`

A reusable label-value stat block with an optional icon, hint, tone, and compact layout for dense card content.

### `DashboardHeader`

The dark hero region containing the Northstar brand, primary navigation, advisor profile, dashboard title, tagline, actions, and weekly progress summary.

## Design system

The visual language lives in `src/styles/global.css` and is composed from custom properties, including:

- **Colors:** `--color-primary`, `--color-accent`, `--color-canvas`, `--color-surface`, `--color-ink`, plus supporting tones
- **Type:** `--font-display`, `--font-body`, `--text-xs` through `--text-hero`
- **Spacing:** `--space-1` through `--space-16`
- **Shape:** `--radius-sm` through `--radius-pill`
- **Elevation:** `--shadow-soft`, `--shadow-float`

Components keep their own stylesheets, consume the shared tokens, and include responsive layouts for desktop, tablet, and mobile.

## Project structure

```text
Lab_1/
├─ public/
│  ├─ avatars/            # six local learner portraits
│  └─ favicon.svg
├─ src/
│  ├─ components/
│  │  ├─ CourseTag.jsx
│  │  ├─ DashboardHeader.jsx
│  │  ├─ StatBadge.jsx
│  │  ├─ StudentCard.jsx
│  │  └─ buttons.css
│  ├─ data/
│  │  └─ students.js
│  ├─ styles/
│  │  └─ global.css
│  ├─ App.jsx
│  ├─ App.css
│  └─ main.jsx
├─ index.html
└─ package.json
```

## Run locally

```bash
cd Lab_1
npm install
npm run dev
```

Vite prints the local development URL, usually <http://localhost:5173>.

## Quality checks

```bash
npm run lint
npm run build
```

The production bundle is written to `dist/`.
