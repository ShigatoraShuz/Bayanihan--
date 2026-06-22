# REPO.md — GitHub Repository Guide

Project: **Bayanihan Board**  
Stack: **React + TypeScript + Tailwind CSS + React Router + MVVM + localStorage**  
Purpose: This file guides how the team should name branches, write commit messages, push files, and keep the repository clean.

---

## 1. Repository Rules

All code pushed to the repository must follow the project documents:

- `PLAN.md`
- `AGENT.md`
- `REPO.md`

Before every push, run:

```bash
npm run build
```

Do not push code that breaks the build.

---

## 2. Branch Naming Format

Use lowercase kebab-case.

```txt
type/short-task-name
```

Examples:

| Branch Name | Purpose |
|---|---|
| `feature/login-screen` | Adding the UI for the login screen |
| `feature/login-api` | Creating login with authentication |
| `update/login-screen` | Revising the color palette or layout |
| `bugfix/login-button` | Fixing button navigation |
| `bugfix/login-auth` | Fixing authentication issues |

---

## 3. Allowed Branch Types

| Type | Use When |
|---|---|
| `feature/` | Adding a new page, component, or major functionality |
| `update/` | Improving an existing feature, UI, layout, or content |
| `bugfix/` | Fixing a broken feature or incorrect behavior |
| `docs/` | Adding or updating documentation files |
| `refactor/` | Improving code structure without changing behavior |
| `style/` | Updating visual design, spacing, colors, or responsive layout |
| `test/` | Adding or fixing tests |
| `chore/` | Maintenance tasks such as cleanup or dependency updates |
| `hotfix/` | Urgent fix for a critical issue |

---

## 4. Bayanihan Board Branch Examples

| Branch Name | Purpose |
|---|---|
| `feature/mvvm-foundation` | Create MVVM folders, routes, types, and storage helpers |
| `feature/shared-ui-components` | Add reusable Button, Card, Badge, Modal, and layout components |
| `feature/landing-page` | Build the Bayanihan Board landing page |
| `feature/request-board` | Build browse requests page with cards |
| `feature/create-request-flow` | Build multi-step create request form |
| `feature/request-details` | Build request details page and progress visual |
| `feature/volunteer-commitment-modal` | Add volunteer commitment modal |
| `feature/notifications-page` | Build mock notifications page |
| `feature/profile-page` | Build profile and settings page |
| `feature/admin-dashboard` | Build mock admin dashboard |
| `update/bayanihan-theme` | Improve Filipino-inspired colors and visual identity |
| `update/bahay-kubo-progress` | Improve bahay-kubo SVG progress visual |
| `bugfix/router-navigation` | Fix broken route navigation |
| `bugfix/localstorage-sync` | Fix localStorage read/write issue |
| `docs/update-routes-md` | Update route documentation |

---

## 5. Commit Message Format

Use this format:

```txt
type/clear-action-description
```

Rules:

- Use lowercase kebab-case.
- Be specific.
- Keep the message short but meaningful.
- One commit should focus on one logical change.
- Do not use vague messages like `update`, `fix`, `changes`, or `final`.

Good examples:

```txt
setup/mvvm-routing-types-storage
feature/shared-bayanihan-ui-components
feature/landing-hero-section
feature/request-card-component
feature/bahay-kubo-progress-visual
update/refine-cream-navy-theme
bugfix/fix-router-lazy-imports
bugfix/fix-request-card-progress-value
docs/add-repo-guidelines
refactor/clean-shared-component-props
style/improve-mobile-navbar-spacing
```

Bad examples:

```txt
update
fixed
final
changes
done
new stuff
try again
```

---

## 6. Commit Types

| Commit Type | Purpose | Example |
|---|---|---|
| `setup/` | Initial setup, configuration, tooling | `setup/vite-tailwind-router` |
| `feature/` | New feature or component | `feature/request-card-component` |
| `update/` | Improvement to existing code | `update/refine-bayanihan-theme` |
| `bugfix/` | Fix incorrect behavior | `bugfix/fix-modal-close-action` |
| `docs/` | Documentation only | `docs/update-routes-md` |
| `refactor/` | Structure cleanup without behavior change | `refactor/extract-storage-helpers` |
| `style/` | UI-only styling change | `style/improve-card-spacing` |
| `test/` | Testing-related changes | `test/add-request-filter-tests` |
| `chore/` | Maintenance | `chore/remove-unused-imports` |

---

## 7. Phase-Based Branch and Commit Guide

### Phase 1 — Foundation

Branch:

```bash
git checkout -b feature/mvvm-foundation
```

Work included:

- Project folder structure
- TypeScript types
- Mock data
- localStorage helpers
- Storage keys
- Central routes
- Placeholder MVVM views
- `ROUTES.md`

Commit:

```bash
git add .
git commit -m "setup/mvvm-routing-types-storage"
git push origin feature/mvvm-foundation
```

---

### Phase 2 — Shared UI Components

Branch:

```bash
git checkout -b feature/shared-ui-components
```

Work included:

- `AppShell`
- `Navbar`
- `Button`
- `Card`
- `Badge`
- `ProgressBar`
- `BahayKuboProgress`
- `RequestCard`
- `Modal`
- `Toast`
- `Input`
- `Select`
- `EmptyState`

Commit:

```bash
git add .
git commit -m "feature/shared-bayanihan-ui-components"
git push origin feature/shared-ui-components
```

---

### Phase 3 — Landing Page

Branch:

```bash
git checkout -b feature/landing-page
```

Commit:

```bash
git add .
git commit -m "feature/landing-page-ui"
git push origin feature/landing-page
```

---

### Phase 4 — Browse Requests Page

Branch:

```bash
git checkout -b feature/request-board
```

Commit:

```bash
git add .
git commit -m "feature/request-board-search-filter-sort"
git push origin feature/request-board
```

---

### Phase 5 — Create Help Request Flow

Branch:

```bash
git checkout -b feature/create-request-flow
```

Commit:

```bash
git add .
git commit -m "feature/create-request-multistep-form"
git push origin feature/create-request-flow
```

---

### Phase 6 — Request Details and Volunteer Flow

Branch:

```bash
git checkout -b feature/request-details-volunteer-flow
```

Commit:

```bash
git add .
git commit -m "feature/request-details-volunteer-flow"
git push origin feature/request-details-volunteer-flow
```

---

## 8. Files That Should Be Pushed

Push these files:

```txt
src/
public/
docs/
PLAN.md
AGENT.md
REPO.md
package.json
package-lock.json
vite.config.ts
tsconfig.json
tailwind.config.ts
index.html
README.md
.gitignore
```

Push source code, documentation, configuration files, and public assets required by the app.

---

## 9. Files That Should Not Be Pushed

Do not push:

```txt
node_modules/
dist/
.env
.env.local
.env.production
.DS_Store
.vscode/
.idea/
*.log
coverage/
```

Make sure `.gitignore` includes these.

---

## 10. Recommended `.gitignore`

```gitignore
node_modules
dist
dist-ssr
coverage

.env
.env.local
.env.development.local
.env.test.local
.env.production.local

.DS_Store
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

.vscode
.idea
```

---

## 11. Standard Push Workflow

Use this workflow for every task:

```bash
git status
git checkout main
git pull origin main
git checkout -b feature/example-task
npm run build
git add .
git commit -m "feature/example-task"
git push origin feature/example-task
```

Then open a Pull Request on GitHub.

---

## 12. Pull Request Checklist

Before creating a Pull Request, confirm:

- [ ] Branch name follows the format.
- [ ] Commit message follows the format.
- [ ] `npm run build` passes.
- [ ] No TypeScript errors.
- [ ] No unused files were added.
- [ ] No `node_modules` or `dist` folder was pushed.
- [ ] MVVM rules were followed.
- [ ] View files do not contain `useState` or `useEffect`.
- [ ] UI is responsive.
- [ ] Styling matches Bayanihan Board identity.
- [ ] Documentation is updated if routes or structure changed.

---

## 13. MVVM Commit Safety Rules

Before pushing a feature, check these rules:

| Layer | Allowed | Not Allowed |
|---|---|---|
| View | JSX rendering, calling ViewModel | `useState`, `useEffect`, localStorage, filtering |
| ViewModel | State, effects, handlers, localStorage, derived data | JSX |
| Model | Types, interfaces, constants | Functions, hooks, side effects |
| Shared Components | Props-only reusable UI | Feature-specific business logic |

---

## 14. Example Complete Flow

```bash
git checkout main
git pull origin main
git checkout -b feature/shared-ui-components

npm run build

git add .
git commit -m "feature/shared-bayanihan-ui-components"
git push origin feature/shared-ui-components
```

Open a Pull Request with this title:

```txt
feature/shared-bayanihan-ui-components
```

Suggested PR description:

```md
## Summary

Implemented shared reusable UI components for Bayanihan Board.

## Added

- AppShell
- Navbar
- Button
- Card
- Badge
- ProgressBar
- BahayKuboProgress
- RequestCard
- Modal
- Toast
- Input
- Select
- EmptyState

## Validation

- [x] npm run build passes
- [x] Components are typed
- [x] Components use props only
- [x] MVVM structure is preserved
```

---

## 15. Golden Rule

Every push should answer this:

```txt
What did this branch change, and can another developer understand it quickly?
```

If the answer is no, rename the branch, rewrite the commit message, or split the work into smaller commits.
