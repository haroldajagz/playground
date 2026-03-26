# Playground — Project Pipeline

Replicable process for setting up, connecting, and deploying a Next.js creative portfolio project.

---

## 1. Scaffold the Project

```bash
npx create-next-app@15 <project-name> \
  --typescript --tailwind --eslint --app --src-dir \
  --import-alias "@/*" --use-npm --turbopack

cd <project-name>
```

## 2. Install Dependencies

```bash
npm install gsap framer-motion zustand @tanstack/react-query lucide-react agentation
npm install @fontsource/ibm-plex-mono   # or any project font
```

## 3. Create Directory Structure

```bash
mkdir -p src/{components,hooks,context,lib,store}
mkdir -p public/{audio,videos,images}
```

## 4. Set Up Design System

- Replace `src/app/globals.css` with Tailwind v4 `@theme` block containing all design tokens (colors, spacing, radii, z-index, transitions, easing)
- PostCSS config already uses `@tailwindcss/postcss` (no autoprefixer needed)

## 5. Build Foundation

| File | Purpose |
|------|---------|
| `src/lib/types.ts` | Data interfaces |
| `src/lib/constants.ts` | Site config, pagination |
| `src/lib/mock-data.ts` | Mock project data with cursor pagination |
| `src/lib/gsap-config.ts` | SSR-safe GSAP plugin registration |
| `src/store/use-app-store.ts` | Zustand store |
| `src/context/*.tsx` | Providers (audio, react-query) |
| `src/hooks/*.ts` | Custom hooks (GSAP, IntersectionObserver, video hover, data fetching) |

## 6. Build Components + Pages

- Components in `src/components/`
- Pages via App Router in `src/app/`
- Use Figma MCP + Agentation for design-driven iteration

## 7. Connect to GitHub

```bash
# From the project root (where package.json lives)
git remote add origin https://github.com/<user>/<repo>.git

# Stage all files
git add .

# Initial commit
git commit -m "feat: initial project scaffold with design system and components"

# Push to remote
git push -u origin main
```

## 8. Subsequent Commits

```bash
# Check what changed
git status
git diff

# Stage specific files
git add src/components/navigation.tsx src/lib/mock-data.ts

# Commit with descriptive message
git commit -m "feat: update navigation and swap images for videos"

# Push
git push
```

## 9. Deploy (Vercel)

```bash
# Install Vercel CLI (one-time)
npm i -g vercel

# Link project (first time)
vercel link

# Deploy preview
vercel

# Deploy to production
vercel --prod
```

Or connect the GitHub repo directly in the Vercel dashboard for automatic deploys on push.

## 10. Environment Variables

For future API integrations, set env vars in:
- `.env.local` (local development, git-ignored)
- Vercel dashboard (production)

---

## Key Commands Reference

| Action | Command |
|--------|---------|
| Dev server | `npm run dev` |
| Build | `npm run build` |
| Lint | `npm run lint` |
| Git status | `git status` |
| Commit | `git add . && git commit -m "message"` |
| Push | `git push` |
| Deploy preview | `vercel` |
| Deploy prod | `vercel --prod` |

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, Turbopack)
- **Styling:** Tailwind CSS v4 (`@theme` tokens, no JS config)
- **Animation:** GSAP + ScrollTrigger, Framer Motion
- **State:** Zustand
- **Data:** TanStack React Query
- **Font:** IBM Plex Mono
- **Feedback:** Agentation (visual annotation tool)
