# LearnNest

LearnNest is a Coursera-inspired online learning platform frontend built with **React**, **Vite**, and **Tailwind CSS**. It currently runs standalone using static course data and browser `localStorage` mock state so frontend development can move independently of the Java/DBMS backend.

Configured with `base: './'` in `vite.config.js` and `HashRouter` in `src/App.jsx` for smooth static hosting and future **Capacitor** packaging.

## Tech Stack

| Layer | Technology | Version / Details |
| :--- | :--- | :--- |
| UI Library | React | `^19.3.1` (`react`, `react-dom`) |
| Build Tool | Vite | `^8.4.5` (`@vitejs/plugin-react`, `base: './'`) |
| Styling | Tailwind CSS v4 | `^4.3.5` (`@tailwindcss/vite`) |
| Routing | React Router | `^7.18.8` (`HashRouter`) |
| Icons | Lucide React | `^1.97.0` |
| Linter | Oxlint | `^1.98.0` (`.oxlintrc.json`) |
| Mock Persistence | Browser `localStorage` | Auth (`learnnest_auth_user_v1`) & Learning (`learnnest_learning_state_v1`) |
| Mock Catalog | Static JSON | `src/data/courses.json` |

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the local development server
npm run dev

# 3. Lint and create a production build (outputs to dist/)
npm run lint && npm run build
```

Other available script:

```bash
npm run preview   # Preview the production dist/ bundle locally
```

## Implemented Routes

All routes are declared inside `HashRouter` in `src/App.jsx`. The `Navbar` and `Footer` wrap every route except `/onboarding`.

| Route | Page Component | Description |
| :--- | :--- | :--- |
| `/` | `Home` | Main landing page with featured sections, catalog highlights, and CTAs |
| `/business` | `Business` | Enterprise / LearnNest for Business marketing and team plan page |
| `/universities` | `Universities` | Higher education / LearnNest for Campus page |
| `/governments` | `Governments` | Public-sector workforce training / LearnNest for Government page |
| `/onboarding` | `Onboarding` | Post-signup goal selection flow (renders without `Navbar` or `Footer`) |
| `/my-learning` | `MyLearning` | Learner dashboard showing enrolled courses, progress, and certificates |
| `/degrees` | `Degrees` | Online degree programs directory |
| `/org-dashboard` | `OrgDashboard` | Organization admin/learner dashboard for org-scoped accounts |
| `/profile` | `Profile` | User profile editor, recovery email, and workspace/account settings |
| `/purchases` | `Purchases` | Order and subscription purchase history |
| `/updates` | `Updates` | Account and platform notifications/updates feed |
| `/help-center` | `HelpCenter` | Learner support articles and FAQs |
| `/plus` | `Plus` | LearnNest Plus subscription landing page |
| `/courses` | `Courses` | Full searchable/filterable course catalog |
| `/courses/:slug` | `CourseDetail` | Individual course overview, syllabus, and enrollment page |
| `/learn/:slug` | `Learn` | Course player view for completing lessons by module |
| `*` | `Home` | Catch-all fallback route |

## Project Structure

```text
src/
├── assets/                   # Static brand assets (learnnest-mark.svg)
├── components/               # Reusable UI (Navbar, Footer, AuthModal, etc.)
├── context/
│   ├── AuthContext.jsx       # Mock authentication, profile, workspace & onboarding state
│   └── LearningContext.jsx   # Mock course enrollments & lesson completion state
├── data/
│   └── courses.json          # Local starter course catalog
├── pages/                    # Route view components mapped in src/App.jsx
├── utils/
│   └── courseLessons.js      # Generates lesson IDs/modules from course syllabus
├── App.jsx                   # HashRouter, layout shell, and route table
├── index.css                 # Tailwind CSS v4 entry and design tokens
└── main.jsx                  # React root entry point
```

## Where to Plug In the Java Backend

The frontend isolates all persisted state inside two React Context providers. Replace the `localStorage` logic in these two files with `fetch`/API calls to the Java backend:

1. **`src/context/AuthContext.jsx`** (currently persists to `localStorage` key `learnnest_auth_user_v1`)
   - Replace `loadStoredUser()` with a session bootstrap call (e.g., `GET /api/auth/me`).
   - Replace local state updates inside:
     - `login({ name, email, accountType, organizationName, ssoVerified, recoveryEmail, orgRole, activeWorkspace })`
     - `loginWithSSO(provider)`
     - `logout()`
     - `updateProfile({ name, organizationName })`
     - `updateRecoveryEmail(email)`
     - `switchWorkspace(workspace)`
     - `completeOnboarding(goal)` / `skipOnboarding()`
   - Remove the `useEffect` that writes `user` to `localStorage` once the backend manages sessions (HTTP-only cookie or token).

2. **`src/context/LearningContext.jsx`** (currently persists to `localStorage` key `learnnest_learning_state_v1`)
   - Replace `loadInitialState()` with a fetch of the authenticated user's enrollments and completed lessons.
   - Replace local state mutations inside:
     - `enrollCourse(slug)`
     - `toggleLessonComplete(lessonId, courseSlug)`
   - Keep the read helpers (`isEnrolled`, `isLessonCompleted`, `getCourseProgress`) working off hydrated server state.

3. **Catalog Data (`src/data/courses.json`)** *(optional next step)*
   - Swap static imports of `src/data/courses.json` with a backend catalog API (e.g., `GET /api/courses` and `GET /api/courses/{slug}`).

See [`API_CONTRACT.md`](./API_CONTRACT.md) for the relational database schema, column definitions, and exact JSON shapes expected by the UI.
