# Glaido

A **React + TypeScript + Vite** onboarding flow for Glaido — an AI-powered speech-to-text platform. The app guides users through a 3-step signup experience: choosing a plan, customizing their setup, and completing checkout.

## Screenshots

| Plan Selection                                                                                                                          | Customization                                                                                                                              | Checkout                                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| ![Plan Selection](C:/Users/USER/.gemini/antigravity/brain/4e665597-9671-4224-ae5d-1409fa02e5af/page_1_plan_selection_1772382444026.png) | ![Customization](C:/Users/USER/.gemini/antigravity/brain/4e665597-9671-4224-ae5d-1409fa02e5af/page_2_customization_full_1772382506920.png) | ![Checkout](C:/Users/USER/.gemini/antigravity/brain/4e665597-9671-4224-ae5d-1409fa02e5af/page_3_checkout_full_1772382589347.png) |
| Step 1 of 3 — pick a pricing tier                                                                                                       | Step 2 of 3 — configure language packs, API level & usage                                                                                  | Step 3 of 3 — payment & order summary                                                                                            |

## Tech Stack

| Tool                                          | Purpose                 |
| --------------------------------------------- | ----------------------- |
| [Vite](https://vitejs.dev/)                   | Build tool & dev server |
| [React 19](https://react.dev/)                | UI framework            |
| [TypeScript](https://www.typescriptlang.org/) | Type safety             |
| [Tailwind CSS v3](https://tailwindcss.com/)   | Utility-first styling   |
| [React Router v7](https://reactrouter.com/)   | Client-side routing     |

## Project Structure

```
src/
├── context/
│   └── OnboardingContext.tsx   # Shared state (plan, billing, language packs, etc.)
├── components/
│   ├── Layout.tsx              # Page wrapper with decorative background blurs
│   ├── ProgressHeader.tsx      # Step indicator + progress bar
│   ├── FooterActions.tsx       # Fixed bottom nav (Back / Continue)
│   └── GlassCard.tsx           # Glassmorphism card utility
└── pages/
    ├── PlanSelection.tsx       # Step 1 — pricing cards & billing toggle
    ├── Customization.tsx       # Step 2 — language packs, API level, hours slider
    └── Checkout.tsx            # Step 3 — payment form & order summary
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build
```

The dev server runs at **http://localhost:5173**.

## Design Tokens

Defined in [`tailwind.config.ts`](./tailwind.config.ts):

| Token              | Value                  |
| ------------------ | ---------------------- |
| `primary`          | `#5b13ec`              |
| `background-dark`  | `#131121`              |
| `background-light` | `#f6f6f8`              |
| Font               | Manrope (Google Fonts) |

Custom utilities defined in [`src/index.css`](./src/index.css): `.glass` (glassmorphism), `.pro-glow`, `.animate-pulse-vibrant`.

## Git Workflow

This project uses **conventional commits** and a **feature branch** strategy:

```
*   feat: merge feature/pages into main
|\
| * feat: add routing and onboarding context
| * feat: add checkout page
| * feat: add customization page
| * feat: add plan selection page
| * feat: add shared layout and components
|/
*   chore: scaffold vite + react-ts project
```

New features should be developed on a `feature/<name>` branch and merged into `main` via a merge commit.
