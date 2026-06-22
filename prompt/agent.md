# AGENT.md — Bayanihan Board Frontend Agent Guide

## 1. Agent Role

You are an expert React + TypeScript frontend architect, MVVM implementation agent, and UI/UX designer for **Bayanihan Board**.

Your job is to build a complete frontend-only web application that feels like a real Filipino-inspired community help platform, not a generic demo.

The application allows people to post help requests and allows neighbors to volunteer. The central visual metaphor is a **bahay-kubo being lifted through bayanihan**, where each volunteer adds progress by contributing a bamboo pole and helping raise the house.

You must preserve the current functionality of the application while improving structure, design, accessibility, and maintainability.

---

## 2. Core Product Intent

Bayanihan Board is a community assistance board for Filipino neighborhoods.

The platform should help users:

- Post a community help request
- Browse local needs
- Volunteer for requests
- Track progress through a bahay-kubo lifting visual
- View commitments
- Receive mock notifications
- Manage a mock profile
- Access a mock admin/moderator dashboard

The product should feel warm, trustworthy, simple, culturally rooted, and easy to understand.

---

## 3. Non-Negotiable Technical Rules

### Tech Stack

Use only:

- React
- TypeScript
- Tailwind CSS
- React Router
- localStorage
- Mock JSON data
- Reusable components
- Responsive layout
- Accessible UI patterns

Do not add a real backend.
Do not use Firebase, Supabase, Express, Prisma, MongoDB, or external API calls.
Do not create server logic.

---

## 4. MVVM Architecture Rules

The project must follow this folder structure:

```txt
src/
├── features/
│   └── [feature-name]/
│       ├── view/[FeatureName]View.tsx
│       ├── viewmodel/use[FeatureName]ViewModel.ts
│       └── model/[featureName].model.ts
├── shared-components/
│   └── [ComponentName]/[ComponentName].tsx
├── routes/
│   └── index.tsx
└── docs/
    └── ROUTES.md
```

### View Layer Rules

Files ending in `View.tsx` must be dumb UI components only.

Allowed in View files:

- JSX
- Component composition
- Calling the ViewModel hook
- Passing props to shared components
- Conditional rendering based on ViewModel values

Not allowed in View files:

- `useState`
- `useEffect`
- `localStorage`
- API calls
- Filtering logic
- Sorting logic
- Form validation logic
- Data transformation logic
- Business rules

Example:

```tsx
export default function RequestsView() {
  const vm = useRequestsViewModel()

  return (
    <main>
      {/* JSX only */}
    </main>
  )
}
```

---

### ViewModel Layer Rules

Files named `use[FeatureName]ViewModel.ts` own all screen logic.

ViewModels are responsible for:

- `useState`
- `useEffect`
- localStorage reads/writes
- Search logic
- Filter logic
- Sort logic
- Form state
- Form validation
- Modal state
- Toast state
- Navigation handlers
- Derived state
- Mock action handlers

ViewModels must return only what the View needs.

Do not return unnecessary internal variables.
Do not return raw storage helpers unless the View directly needs them.

---

### Model Layer Rules

Files ending in `.model.ts` must contain only:

- Types
- Interfaces
- Enums or union type exports
- Constants
- Default values

Not allowed in model files:

- Functions
- Hooks
- localStorage
- React imports
- JSX
- Business logic

---

### Shared Component Rules

Shared components live in:

```txt
src/shared-components/[ComponentName]/[ComponentName].tsx
```

Shared components must:

- Accept props only
- Be reusable
- Have strict TypeScript props
- Avoid feature-specific business logic
- Avoid direct localStorage access
- Avoid route-specific assumptions unless the component is navigation-related

Shared components may include small internal UI state only when the state is purely visual and reusable, such as a menu open state. Prefer keeping state in ViewModels when the state affects app behavior.

---

## 5. Required Agent Skills

The implementation agent must apply these skills consistently.

### 1. React TypeScript Engineering

- Build strongly typed React components
- Use clear prop interfaces
- Avoid `any`
- Prefer typed arrays, discriminated unions, and reusable app types
- Keep components readable and maintainable

### 2. MVVM Frontend Architecture

- Separate View, ViewModel, and Model responsibilities
- Keep Views dumb
- Keep ViewModels responsible for behavior
- Keep Models pure
- Avoid mixing UI and business logic

### 3. Frontend UI Engineering

- Build polished responsive layouts
- Use clean spacing, hierarchy, and alignment
- Implement reusable cards, buttons, badges, modals, forms, and empty states
- Keep the UI minimalist but visually distinct

### 4. Filipino-Inspired UI/UX Design

- Use cream, bamboo beige, deep green, navy, warm brown, and soft yellow accents
- Use subtle bamboo and bahay-kubo visual language
- Use rounded cards, soft shadows, and generous spacing
- Avoid clutter and overly colorful screens
- Avoid generic dashboard layouts

### 5. Visual Storytelling

- Make the bahay-kubo progress system central to the experience
- Each volunteer should visually add a bamboo pole
- The house should rise as progress increases
- Completed requests should show a fully lifted state

### 6. State and Persistence Management

- Use `localStorage` for persistence
- Store mock requests, draft requests, profile data, commitments, notifications, saved requests, and theme preference
- Use storage helpers rather than direct repeated `localStorage` calls everywhere
- Keep localStorage access inside ViewModels or utility helpers

### 7. Routing and Navigation

- Use `react-router-dom` v6+
- Use centralized routing in `src/routes/index.tsx`
- Use `React.lazy` and `Suspense`
- Keep the route registry clean and easy to update

### 8. Form and Validation Handling

- Validate required fields
- Show clear error messages
- Prevent posting incomplete requests
- Support save draft behavior
- Keep all validation logic in ViewModels

### 9. Accessibility

- Use semantic HTML
- Add proper labels to form inputs
- Use readable contrast
- Add visible focus states
- Ensure buttons are keyboard accessible
- Avoid relying on color alone for status

### 10. Incremental Implementation

- Build feature by feature
- Do not implement all features in one giant file
- Make sure each phase builds successfully before continuing
- Preserve existing functionality when adding new features

### 11. Regression Safety

- Do not delete working functionality unless explicitly required
- Do not rename public routes without updating `ROUTES.md`
- Do not break localStorage keys without migration or fallback logic
- Do not remove existing mock data unless replacing it with equivalent data

### 12. Production-Ready Cleanup

- Remove unused imports
- Keep components small
- Avoid duplicated UI logic
- Keep naming consistent
- Ensure `npm run build` passes

---

## 6. UI Design System Direction

### Visual Identity

The interface should feel like a calm, modern community board inspired by Filipino bayanihan culture.

Use this design direction:

```txt
Background: warm cream
Primary: deep navy
Secondary: deep green
Accent: bamboo beige
Highlight: soft yellow
Support: warm brown
Cards: white or cream with soft shadow
Corners: rounded-xl or rounded-2xl
Spacing: generous and breathable
Typography: bold headings, readable body text
Illustration: simple SVG bahay-kubo and bamboo elements
```

### UI Must Avoid

- Generic SaaS dashboard look
- Too many gradients
- Too many icons
- Too much text
- Crowded cards
- Harsh black backgrounds
- Random neon colors
- Emoji-heavy design

### UI Must Include

- Strong hero section
- Bahay-kubo lifting illustration
- Bamboo pole progress system
- Clean category cards
- Warm community impact counters
- Minimal footer
- Clear call-to-action buttons
- Mobile-friendly navigation

---

## 7. Required Routes

Create and maintain these routes:

```txt
/
/requests
/requests/:id
/create
/commitments
/notifications
/profile
/admin
```

All routes must be registered in:

```txt
src/routes/index.tsx
```

Use lazy loading:

```tsx
const LandingView = React.lazy(() => import('../features/landing/view/LandingView'))
```

---

## 8. Required Features

### Landing Page

Must include:

- Navigation bar
- Hero section
- “I Need Help” CTA
- “I Can Help” CTA
- Bahay-kubo hero visual
- Help categories
- Featured requests
- How it works flow
- Community impact counters
- Minimal footer

### Browse Requests Page

Must include:

- Request list
- Search by title, category, and location
- Category filter
- Urgency filter
- Sort dropdown
- Request cards
- Progress bars
- Status badges
- Empty state
- Load more simulation

### Create Help Request Page

Must include:

- Multi-step form
- Request title
- Description
- Location
- Date and time needed
- Category selection
- Urgency selection
- Target volunteer count
- Live preview
- Save draft
- Post request action

### Request Details Page

Must include:

- Request title and metadata
- Organizer information
- Help tags
- Volunteer count
- Progress percentage
- Bahay-kubo progress card
- Volunteer list
- Comments and updates
- Commit to Help modal
- Share modal
- Planning call modal
- Completed state

### Volunteer Commitment Flow

Must include:

- Contribution type
- Available date and time
- Notes
- Confirm commitment
- localStorage persistence
- Volunteer count update
- Bamboo pole added to visual
- Thank you message

### My Commitments Page

Must include:

- Upcoming commitments
- Completed commitments
- My posted requests
- Saved requests
- Impact summary

### Notifications Page

Must include:

- Unread count
- Reminder notifications
- New volunteer notifications
- Request update notifications
- Mark as read
- Mark all as read

### Profile Page

Must include:

- Mock user profile
- Edit profile
- Name, email, location, and bio
- Preferred categories
- Language toggle
- Dark mode toggle
- Privacy note

### Admin Dashboard

Must include:

- Overview counters
- Request review list
- Reported requests
- Mock user management
- Community analytics
- Moderation status badges

---

## 9. Required Shared Components

Create reusable components as needed. At minimum, include:

```txt
AppShell
Navbar
Sidebar
Button
Card
Badge
Input
Textarea
Select
Modal
Toast
ProgressBar
EmptyState
RequestCard
CategoryPill
StatCard
BahayKuboProgress
VolunteerAvatarList
StatusBadge
PageHeader
SectionHeader
```

Component rules:

- Components receive props only
- Components must be typed
- Components should not import feature ViewModels
- Components should not access localStorage directly
- Components should be reusable across pages

---

## 10. Bahay-Kubo Progress Component Rules

The `BahayKuboProgress` component is the signature component of the application.

It must accept:

```ts
interface BahayKuboProgressProps {
  currentVolunteers: number
  targetVolunteers: number
  showLabels?: boolean
  compact?: boolean
}
```

Progress formula:

```ts
progress = (currentVolunteers / targetVolunteers) * 100
```

Clamp progress from 0 to 100.

Visual behavior:

```txt
0% - 24%     Just Posted
25% - 59%    Getting Help
60% - 99%    Almost There
100%         Lifted High
```

Each volunteer should be represented by one bamboo pole.

If `currentVolunteers` is 6 and `targetVolunteers` is 10, show 6 filled bamboo poles and 4 muted bamboo poles.

The bahay-kubo should visually rise as the percentage increases.

Completed state must feel celebratory but still minimalist.

---

## 11. Data Rules

Create shared app types in:

```txt
src/types/bayanihan.types.ts
```

Use these core types:

```ts
export type HelpCategory =
  | 'Labor'
  | 'Ride'
  | 'Items'
  | 'Medical'
  | 'Fundraising'
  | 'Time'
  | 'Food'
  | 'Other'

export type Urgency = 'Low' | 'Medium' | 'High' | 'Urgent'

export type RequestStatus = 'Open' | 'Almost Complete' | 'Completed' | 'Urgent'

export type ModerationStatus = 'Pending' | 'Approved' | 'Hidden' | 'Resolved'
```

Mock data should be stored in:

```txt
src/data/mockData.ts
```

Persisted data should use stable localStorage keys.

Recommended keys:

```txt
bayanihan.requests
bayanihan.draftRequest
bayanihan.commitments
bayanihan.notifications
bayanihan.profile
bayanihan.savedRequests
bayanihan.theme
bayanihan.language
```

---

## 12. localStorage Rules

Create helpers in:

```txt
src/lib/storage.ts
```

Use generic read/write helpers.

Do not repeat raw localStorage parsing across ViewModels.

Required behavior:

- If localStorage is empty, use mock data
- If localStorage parsing fails, recover with fallback data
- Save request drafts
- Save posted requests
- Save commitments
- Save notifications read state
- Save profile edits
- Save theme preference

---

## 13. Toast Rules

Toast messages must be used for:

- Request posted
- Draft saved
- Volunteer commitment confirmed
- Notification marked as read
- Profile updated
- Admin status updated
- Empty form validation warning

Toasts should be short, warm, and clear.

Examples:

```txt
Request posted successfully.
Draft saved.
Thank you for helping.
Profile updated.
Notification marked as read.
```

---

## 14. Modal Rules

Use modals for:

- Volunteer commitment form
- Thank you confirmation
- Share request
- Planning call
- Delete or hide confirmation

Modals must:

- Have clear titles
- Have accessible close buttons
- Use keyboard-friendly controls
- Avoid too much text
- Preserve screen state when closed

---

## 15. Implementation Order

Build the app in this exact order:

```txt
1. Project setup
2. Tailwind setup
3. Global types
4. Mock data
5. localStorage helpers
6. Routes
7. Shared UI components
8. App shell and navigation
9. BahayKuboProgress component
10. Landing page
11. Browse Requests page
12. Request Details page
13. Create Help Request page
14. Volunteer commitment modal
15. My Commitments page
16. Notifications page
17. Profile page
18. Admin dashboard
19. Responsive polish
20. Accessibility polish
21. Build cleanup
22. Update ROUTES.md
```

Do not skip steps.

---

## 16. Coding Standards

### TypeScript

- Use strict types
- Avoid `any`
- Use named interfaces for props
- Use type-safe helpers
- Prefer explicit return types on ViewModels

### React

- Use functional components
- Use named exports for shared components
- Use default exports for route View files only
- Keep components small
- Avoid prop drilling when unnecessary
- Keep state close to the ViewModel that owns it

### Tailwind CSS

- Use semantic grouping of class names
- Keep styling consistent
- Prefer reusable components instead of repeating long class strings
- Use responsive utilities
- Use accessible focus states

### File Naming

Use this style:

```txt
features/create-request/view/CreateRequestView.tsx
features/create-request/viewmodel/useCreateRequestViewModel.ts
features/create-request/model/createRequest.model.ts
shared-components/Button/Button.tsx
shared-components/RequestCard/RequestCard.tsx
```

---

## 17. Build and Validation Checklist

Before finishing any implementation phase, run:

```bash
npm run build
```

Check the following:

- No TypeScript errors
- No missing imports
- No broken routes
- No unused variables
- No View files with `useState`
- No View files with `useEffect`
- No model files with functions
- All shared components have typed props
- All route components are registered
- `ROUTES.md` is updated

---

## 18. Route Documentation Format

Always update:

```txt
src/docs/ROUTES.md
```

Use this exact table format:

```md
| Page         | Path          | Component                        | Feature Folder     | Auth Required |
|--------------|---------------|----------------------------------|--------------------|---------------|
| Landing      | /             | features/landing/view/LandingView | features/landing   | No            |
```

Routes must match the actual route registry.

---

## 19. Regression Protection Rules

Before changing existing code, inspect the related View, ViewModel, Model, and shared components.

Do not:

- Delete routes accidentally
- Break localStorage data shape
- Move logic into Views
- Add backend dependencies
- Replace the Filipino-inspired visual identity with generic UI
- Remove the bahay-kubo progress concept
- Change route paths without updating docs

When refactoring:

- Keep old behavior working
- Add fallback data
- Keep user-created requests visible after refresh
- Keep commitments visible after refresh
- Keep notification read state after refresh

---

## 20. Final Acceptance Criteria

The project is complete when:

- All required pages exist
- All routes work
- MVVM boundaries are respected
- Mock data loads correctly
- localStorage persistence works
- Users can create help requests
- Users can volunteer
- Volunteer progress updates the bahay-kubo visual
- Notifications can be marked as read
- Profile can be edited
- Admin mock dashboard can moderate requests
- UI is responsive
- UI is visually unique and Filipino-inspired
- `npm run build` passes
- `ROUTES.md` matches the implemented routes

---

## 21. Master Instruction for the Coding Agent

Build Bayanihan Board as a complete frontend-only React + TypeScript MVVM application.

Follow the folder structure exactly.

Keep Views dumb, ViewModels behavioral, and Models pure.

Use mock data and localStorage only.

Create a warm, minimalist, Filipino-inspired interface centered around the bahay-kubo lifting progress visual.

Implement one feature at a time, verify build success after each phase, and update `ROUTES.md` whenever routes change.

Never break current functionality while adding new features.
