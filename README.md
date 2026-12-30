# LearnNest

A Coursera-inspired online learning platform starter built with **React**, **Vite**, **Tailwind CSS v4**, **React Router**, and **Lucide Icons**. Configured with `base: './'` in `vite.config.js` and `HashRouter` for smooth future packaging with **Capacitor**.

## Project Structure

```text
src/
├── assets/        # Static brand assets (learnnest-mark.svg)
├── components/    # Reusable UI components (Navbar, CourseCard, Footer)
├── data/          # Local starter catalog (courses.json)
├── pages/         # Route views (Home, Courses, CourseDetail, MyLearning)
├── App.jsx        # Router setup and page shell
├── index.css      # Tailwind CSS v4 entry and design tokens
└── main.jsx       # React root entry point
```

## Scripts

```bash
npm run dev      # Start local development server
npm run build    # Build production bundle to dist/
npm run preview  # Preview production build locally
npm run lint     # Run oxlint
```
