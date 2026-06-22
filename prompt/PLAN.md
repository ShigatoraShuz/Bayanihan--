# Bayanihan Board — PLAN.md

## 1. Project Objective

Build **Bayanihan Board**, a complete frontend-only React + TypeScript web application using MVVM architecture.

The application is a Filipino-inspired community help platform where people can post help requests and others can volunteer. The core creative visual is a **bahay-kubo being lifted through bayanihan**, where each volunteer adds one bamboo pole and raises the house progress.

The final output must feel like a real working prototype, not a generic demo.

---

## 2. Product Summary

**Bayanihan Board** helps local communities coordinate small acts of support:

- A user posts a request for help.
- Other users browse nearby needs.
- Volunteers commit time, labor, rides, food, medical help, items, or funds.
- Each volunteer increases the request progress.
- The progress is visualized as a bahay-kubo being lifted by bamboo poles.
- Users can track commitments, notifications, profile preferences, and mock moderation status.

This is a **frontend-only** prototype using mock data and `localStorage` persistence.

---

## 3. Design Direction From Reference Screens

The UI must follow the attached visual references:

### Visual Identity

- Cream background with warm paper-like softness.
- Deep navy as the main brand color.
- Bamboo green as the action/progress color.
- Bamboo beige, warm brown, and soft yellow as cultural accents.
- Rounded cards with subtle shadows.
- Filipino-inspired bamboo framing and soft geometric patterns.
- Minimal text density.
- Strong visual hierarchy.
- Large whitespace.
- Custom SVG-style bahay-kubo illustration.
- Progress shown through bamboo poles, house rising, and community volunteers.

### Page-Level Inspiration

1. **Landing Page**
   - Large hero statement: “Lift Together. Rise Together.”
   - Bahay-kubo carried by people.
   - Primary CTAs: “I Need Help” and “I Can Help”.
   - Floating progress card.
   - Horizontal category rail.
   - Featured request cards.
   - Simple “Post → Join → Lift” flow.

2. **Browse Requests Page**
   - Dark navy top navigation.
   - Large heading: “Let’s help each other.”
   - Search bar with location selector.
   - Category pill filters.
   - Request list cards with progress visuals.
   - Right-side impact panel and post request CTA.

3. **Request Details Page**
   - Left sidebar navigation.
   - Request title and metadata.
   - Large bahay-kubo progress card.
   - Volunteer list.
   - Status/urgency card.
   - Updates and comments card.
   - Action buttons: “I Can Help”, “Share”, “More”.

4. **Create Request Page**
   - Multi-step form on the left/center.
   - Live preview panel on the right.
   - Stepper showing request progress.
   - Help type cards.
   - Urgency selection.
   - Preview includes bahay-kubo progress.

---

## 4. Tech Stack

Use the following:

- React
- TypeScript
- React Router DOM v6+
- Tailwind CSS
- localStorage
- Mock JSON data
- Reusable components
- Responsive layout
- Accessible UI
- Toast messages
- Modal windows
- MVVM architecture

Optional but allowed if already installed or easy to add:

- `lucide-react` for clean line icons
- `clsx` for conditional class names

Do not add a real backend, Supabase, API calls, or authentication system. Everything is mock and persisted locally.

---

## 5. Architecture Rules

### MVVM Layer Rules

#### View Layer

Path pattern:

```txt
src/features/[feature-name]/view/[FeatureName]View.tsx
```

Rules:

- Functional React component only.
- Dumb UI only.
- Calls the feature ViewModel hook.
- Renders JSX.
- No `useState`.
- No `useEffect`.
- No direct `localStorage` access.
- No business logic.
- No filtering/sorting logic.
- No data mutation logic.
- May pass props into reusable components.

Allowed comment:

```ts
// VIEW LAYER: renders UI only. State and logic live in the ViewModel.
```

#### ViewModel Layer

Path pattern:

```txt
src/features/[feature-name]/viewmodel/use[FeatureName]ViewModel.ts
```

Rules:

- Owns `useState`, `useEffect`, form state, filter state, modal state, toast state, and localStorage calls.
- Contains derived state.
- Contains handlers used by the View.
- Returns only what the View needs.
- May import pure model types/constants.
- May import localStorage helpers.

Allowed comment:

```ts
// VIEWMODEL LAYER: owns state, derived values, persistence, and event handlers.
```

#### Model Layer

Path pattern:

```txt
src/features/[feature-name]/model/[featureName].model.ts
```

Rules:

- Pure TypeScript only.
- Types, interfaces, enums, constants, default values only.
- Zero React imports.
- Zero hooks.
- Zero functions.
- Zero localStorage.
- Zero side effects.

Allowed comment:

```ts
// MODEL LAYER: types and constants only. No functions or hooks.
```

#### Shared Components

Path pattern:

```txt
src/shared-components/[ComponentName]/[ComponentName].tsx
```

Rules:

- Props only.
- No direct data fetching.
- No direct localStorage usage.
- Reusable across features.
- Can have local UI-only state only when unavoidable for accessibility interactions, but prefer controlled props from ViewModels.

#### Routes

Path:

```txt
src/routes/index.tsx
```

Rules:

- Central route registry.
- Use `React.lazy`.
- Use `Suspense`.
- Use `react-router-dom` v6+.
- Do not define route trees inside page components.

---

## 6. Recommended Project Structure

```txt
src/
├── main.tsx
├── App.tsx
├── index.css
├── data/
│   └── mockData.ts
├── features/
│   ├── bayanihan-core/
│   │   └── model/bayanihanCore.model.ts
│   ├── landing/
│   │   ├── view/LandingView.tsx
│   │   ├── viewmodel/useLandingViewModel.ts
│   │   └── model/landing.model.ts
│   ├── browse-requests/
│   │   ├── view/BrowseRequestsView.tsx
│   │   ├── viewmodel/useBrowseRequestsViewModel.ts
│   │   └── model/browseRequests.model.ts
│   ├── create-request/
│   │   ├── view/CreateRequestView.tsx
│   │   ├── viewmodel/useCreateRequestViewModel.ts
│   │   └── model/createRequest.model.ts
│   ├── request-details/
│   │   ├── view/RequestDetailsView.tsx
│   │   ├── viewmodel/useRequestDetailsViewModel.ts
│   │   └── model/requestDetails.model.ts
│   ├── commitments/
│   │   ├── view/CommitmentsView.tsx
│   │   ├── viewmodel/useCommitmentsViewModel.ts
│   │   └── model/commitments.model.ts
│   ├── notifications/
│   │   ├── view/NotificationsView.tsx
│   │   ├── viewmodel/useNotificationsViewModel.ts
│   │   └── model/notifications.model.ts
│   ├── profile/
│   │   ├── view/ProfileView.tsx
│   │   ├── viewmodel/useProfileViewModel.ts
│   │   └── model/profile.model.ts
│   ├── admin/
│   │   ├── view/AdminDashboardView.tsx
│   │   ├── viewmodel/useAdminDashboardViewModel.ts
│   │   └── model/adminDashboard.model.ts
│   └── login/
│       ├── view/LoginView.tsx
│       ├── viewmodel/useLoginViewModel.ts
│       └── model/login.model.ts
├── shared-components/
│   ├── AppShell/AppShell.tsx
│   ├── TopNavigation/TopNavigation.tsx
│   ├── SideNavigation/SideNavigation.tsx
│   ├── Button/Button.tsx
│   ├── Card/Card.tsx
│   ├── Badge/Badge.tsx
│   ├── Input/Input.tsx
│   ├── Textarea/Textarea.tsx
│   ├── Select/Select.tsx
│   ├── Modal/Modal.tsx
│   ├── Toast/Toast.tsx
│   ├── ToastProvider/ToastProvider.tsx
│   ├── ProgressBar/ProgressBar.tsx
│   ├── CategoryPill/CategoryPill.tsx
│   ├── RequestCard/RequestCard.tsx
│   ├── BahayKuboProgress/BahayKuboProgress.tsx
│   ├── EmptyState/EmptyState.tsx
│   ├── Stepper/Stepper.tsx
│   ├── StatCard/StatCard.tsx
│   ├── AvatarStack/AvatarStack.tsx
│   ├── SectionHeader/SectionHeader.tsx
│   ├── ImpactCounter/ImpactCounter.tsx
│   ├── FilterBar/FilterBar.tsx
│   └── ConfirmDialog/ConfirmDialog.tsx
├── shared-utils/
│   ├── storage.ts
│   ├── id.ts
│   ├── date.ts
│   ├── requestStatus.ts
│   └── classNames.ts
├── routes/
│   └── index.tsx
└── docs/
    └── ROUTES.md
```

---

## 7. Domain Model

Create the core shared model here:

```txt
src/features/bayanihan-core/model/bayanihanCore.model.ts
```

```ts
// MODEL LAYER: types and constants only. No functions or hooks.

export type HelpCategory =
  | "Labor"
  | "Ride"
  | "Items"
  | "Medical"
  | "Fundraising"
  | "Time"
  | "Food"
  | "Other"

export type Urgency = "Low" | "Medium" | "High" | "Urgent"

export type RequestStatus = "Open" | "Almost Complete" | "Completed" | "Urgent"

export type ModerationStatus = "Pending" | "Approved" | "Hidden" | "Resolved"

export type UserRole = "User" | "Volunteer" | "Organizer" | "Admin"

export interface User {
  id: string
  name: string
  email: string
  location: string
  bio: string
  role: UserRole
  preferredCategories: HelpCategory[]
}

export interface HelpRequest {
  id: string
  title: string
  description: string
  category: HelpCategory
  location: string
  dateNeeded: string
  urgency: Urgency
  targetVolunteers: number
  currentVolunteers: number
  organizerId: string
  organizerName: string
  status: RequestStatus
  moderationStatus: ModerationStatus
  createdAt: string
  updates: RequestUpdate[]
  comments: Comment[]
  volunteers: VolunteerCommitment[]
}

export interface VolunteerCommitment {
  id: string
  requestId: string
  userId: string
  userName: string
  contributionType: HelpCategory
  availableDateTime: string
  notes: string
  createdAt: string
  completed: boolean
}

export interface Notification {
  id: string
  title: string
  message: string
  type: "Reminder" | "Volunteer" | "Update" | "System"
  read: boolean
  createdAt: string
}

export interface RequestUpdate {
  id: string
  requestId: string
  message: string
  createdAt: string
}

export interface Comment {
  id: string
  requestId: string
  userName: string
  message: string
  createdAt: string
}

export interface AdminReport {
  id: string
  requestId: string
  reason: string
  status: ModerationStatus
  createdAt: string
}

export const HELP_CATEGORIES: HelpCategory[] = [
  "Labor",
  "Ride",
  "Items",
  "Medical",
  "Fundraising",
  "Time",
  "Food",
  "Other",
]

export const URGENCY_LEVELS: Urgency[] = ["Low", "Medium", "High", "Urgent"]

export const REQUEST_STATUSES: RequestStatus[] = [
  "Open",
  "Almost Complete",
  "Completed",
  "Urgent",
]

export const MODERATION_STATUSES: ModerationStatus[] = [
  "Pending",
  "Approved",
  "Hidden",
  "Resolved",
]
```

---

## 8. localStorage Plan

Create helper functions here:

```txt
src/shared-utils/storage.ts
```

### Storage Keys

Use these keys:

```ts
const STORAGE_KEYS = {
  requests: "bayanihan.requests",
  profile: "bayanihan.profile",
  draftRequest: "bayanihan.draftRequest",
  commitments: "bayanihan.commitments",
  notifications: "bayanihan.notifications",
  savedRequests: "bayanihan.savedRequests",
  theme: "bayanihan.theme",
  language: "bayanihan.language",
  reports: "bayanihan.adminReports",
}
```

### Required Storage Behavior

- On first app load, seed localStorage using mock data.
- If data already exists, use saved localStorage data.
- Request creation must append to `bayanihan.requests`.
- Draft saving must update `bayanihan.draftRequest`.
- Volunteer commitment must update:
  - `bayanihan.requests`
  - `bayanihan.commitments`
  - `bayanihan.notifications`
- Mark notification as read must update `bayanihan.notifications`.
- Profile edits must update `bayanihan.profile`.
- Saved requests must update `bayanihan.savedRequests`.
- Theme toggle must update `bayanihan.theme`.
- Language toggle must update `bayanihan.language`.

---

## 9. Mock Data Requirements

Create mock data here:

```txt
src/data/mockData.ts
```

Include:

### Users

Minimum 8 users:

- Maria Santos — Organizer
- Juan Dela Cruz — Volunteer
- Liza Mendoza — Volunteer
- Mark Reyes — Volunteer
- Aiko Tan — Volunteer
- Benjie Salazar — Volunteer
- Carla Pineda — Volunteer
- Admin Kubo — Admin

### Requests

Minimum 12 requests across categories:

1. Help build a bahay-kubo — Labor
2. Ride to hospital check-up — Ride
3. Needed: construction nails — Items
4. Elderly care companion — Time
5. Groceries for lola — Food
6. Medical supplies for barangay clinic — Medical
7. Fundraising for roof repair — Fundraising
8. Volunteers for community clean-up — Labor
9. School supplies for children — Items
10. Food packs after heavy rain — Food
11. Transport for wheelchair user — Ride
12. Help repair bamboo fence — Labor

Each request must include:

- Meaningful title
- Short description
- Category
- Barangay/city location
- Date needed
- Urgency
- Target volunteers
- Current volunteers
- Organizer name
- Status
- Moderation status
- Updates
- Comments
- Volunteers

### Notifications

Minimum 8 notifications:

- Upcoming commitment reminder
- New volunteer joined
- Request update
- System reminder
- Completed request message

### Commitments

Minimum 5 commitments connected to existing requests.

### Reports

Minimum 4 admin reports with different moderation statuses.

---

## 10. Routing Plan

Create central routing here:

```txt
src/routes/index.tsx
```

Routes:

```txt
/
/requests
/requests/:id
/create
/commitments
/notifications
/profile
/admin
/login
```

### Route Implementation Requirements

- Use `React.lazy` for every page.
- Wrap routes in `Suspense`.
- Use a loading fallback component.
- Use `BrowserRouter` in `App.tsx` or `main.tsx`.
- All routes are public because this is a frontend-only prototype.

---

## 11. Shared Components Plan

### 11.1 AppShell

Path:

```txt
src/shared-components/AppShell/AppShell.tsx
```

Purpose:

- Wrap pages with consistent layout.
- Supports top navigation layout and optional side navigation layout.
- Accepts `children`, `variant`, and `activeRoute` props.

### 11.2 TopNavigation

Purpose:

- Shows logo, links, notification bell, profile avatar, and primary CTA.
- Desktop: full nav.
- Mobile: compact menu button.
- Links:
  - Home
  - Requests
  - How It Works
  - About
  - Sign In
  - New Request

### 11.3 SideNavigation

Purpose:

- Used on request details and app-like pages.
- Links:
  - Board
  - My Requests
  - My Activity
  - Messages
  - Profile

### 11.4 Button

Variants:

- `primary`
- `secondary`
- `ghost`
- `outline`
- `success`
- `danger`

States:

- default
- hover
- focus
- disabled
- loading

### 11.5 Card

Variants:

- plain
- elevated
- cream
- navy
- bordered

### 11.6 Badge

Variants:

- category
- urgency
- status
- moderation
- success
- warning
- danger

### 11.7 RequestCard

Props:

- request
- progress
- onOpen
- onSave
- isSaved
- compact

Must show:

- Title
- Category
- Location
- Urgency
- Progress
- Volunteer count
- Status badge
- Small bahay-kubo/pole progress visual

### 11.8 BahayKuboProgress

Path:

```txt
src/shared-components/BahayKuboProgress/BahayKuboProgress.tsx
```

This is the signature component of the app.

Props:

```ts
interface BahayKuboProgressProps {
  currentVolunteers: number
  targetVolunteers: number
  size?: "sm" | "md" | "lg"
  showLabels?: boolean
  animated?: boolean
  completed?: boolean
}
```

Must display:

- Minimal custom SVG bahay-kubo.
- Bamboo poles based on volunteer count.
- Ghost/empty poles for remaining volunteers.
- House rising based on progress.
- Progress percentage.
- Stage label.
- Completed state when progress reaches 100%.

### 11.9 Modal

Used for:

- Volunteer commitment form
- Thank you message
- Planning call
- Share request
- Delete confirmation

Requirements:

- Keyboard close with Escape.
- Click overlay to close.
- Focus visible.
- Accessible labels.

### 11.10 ToastProvider and Toast

Required toast messages:

- Request posted
- Draft saved
- Volunteer commitment confirmed
- Notification marked as read
- Profile updated
- Saved request updated
- Mock share copied
- Planning call scheduled

### 11.11 EmptyState

Used for:

- No matching requests
- No notifications
- No commitments
- No reports

### 11.12 Stepper

Used in Create Request Page.

Steps:

1. What’s needed?
2. Where and when?
3. Type of help
4. Review and post

---

## 12. Progress System

### Formula

```ts
progress = (currentVolunteers / targetVolunteers) * 100
```

Clamp progress between 0 and 100.

### Stage Mapping

| Progress Range | Stage Label      | Visual State                    |
|----------------|------------------|---------------------------------|
| 0%             | Just Posted      | House low, no poles filled      |
| 1%–49%         | Getting Help     | Some poles filled               |
| 50%–89%        | Almost There     | House visibly lifted            |
| 90%–99%        | Nearly Lifted    | Most poles filled               |
| 100%           | Lifted High      | Completed celebration state     |

### Status Mapping

- If urgency is `Urgent` and progress is below 100%, show `Urgent` status.
- If progress is 100%, show `Completed`.
- If progress is 75% to 99%, show `Almost Complete`.
- Otherwise, show `Open`.

### Bamboo Pole Rule

- One committed volunteer equals one filled bamboo pole.
- Remaining target volunteers are shown as ghost poles.
- Current volunteers must never visually exceed target volunteers.
- If current volunteers exceed target, still show 100% and completed state.

### Animation

Use CSS transitions:

- House translates upward as progress increases.
- Filled poles fade/slide in.
- Completed state shows soft glow or green highlight.
- Respect reduced motion with `prefers-reduced-motion`.

---

## 13. Page Specifications

## 13.1 Landing Page

Feature folder:

```txt
src/features/landing/
```

Files:

```txt
view/LandingView.tsx
viewmodel/useLandingViewModel.ts
model/landing.model.ts
```

### ViewModel Responsibilities

- Load featured active requests from localStorage/mock data.
- Compute community impact counters.
- Handle CTA navigation:
  - “I Need Help” → `/create`
  - “I Can Help” → `/requests`
- Return help categories.
- Return featured requests.
- Return impact stats.

### UI Sections

1. Top navigation
2. Hero section
3. Bahay-kubo lifting illustration
4. Floating progress card
5. CTA buttons
6. Help category rail
7. Featured requests preview
8. How it works
9. Community impact counter
10. Footer

### Landing Page Design Notes

- Large hero copy on left.
- Bahay-kubo illustration on center/right.
- Floating progress card on right.
- Bamboo leaves in corners.
- Category rail as elevated rounded card.
- Featured requests in 3 cards.
- Keep text short.

---

## 13.2 Browse Requests Page

Feature folder:

```txt
src/features/browse-requests/
```

Files:

```txt
view/BrowseRequestsView.tsx
viewmodel/useBrowseRequestsViewModel.ts
model/browseRequests.model.ts
```

### ViewModel Responsibilities

- Load all requests.
- Search by title, category, location.
- Filter by category.
- Filter by urgency.
- Sort by:
  - Newest
  - Most urgent
  - Most volunteers
  - Almost complete
- Manage visible count for load more.
- Manage saved request state.
- Compute community impact panel.
- Return empty state when no match.

### UI Sections

1. Navy top navigation
2. Large page heading
3. Search bar
4. Location selector mock
5. Category filter pills
6. Urgency filter
7. Sort dropdown
8. Request list cards
9. Load more button
10. Community impact side panel
11. Post request CTA panel

### Filter Logic

Search must match:

- `request.title`
- `request.category`
- `request.location`

Category filter:

- `All` shows all categories.
- Specific category shows only matching requests.

Urgency filter:

- `All` shows all urgency levels.
- Specific urgency shows only matching urgency.

Sort rules:

- Newest: newest `createdAt` first.
- Most urgent: `Urgent > High > Medium > Low`.
- Most volunteers: highest `currentVolunteers` first.
- Almost complete: highest progress under 100 first.

---

## 13.3 Create Help Request Page

Feature folder:

```txt
src/features/create-request/
```

Files:

```txt
view/CreateRequestView.tsx
viewmodel/useCreateRequestViewModel.ts
model/createRequest.model.ts
```

### ViewModel Responsibilities

- Own multi-step form state.
- Own validation errors.
- Save draft to localStorage.
- Load existing draft if present.
- Clear draft after successful post.
- Create new request object.
- Add new request to localStorage.
- Show toast messages.
- Navigate to the new request detail page after posting.
- Build live preview object.

### Form Steps

#### Step 1: What’s needed?

Fields:

- Request title
- Description

Validation:

- Title required.
- Description required.
- Title minimum 5 characters.

#### Step 2: Where and when?

Fields:

- Location
- Date needed
- Time needed

Validation:

- Location required.
- Date required.
- Time required.

#### Step 3: Type of help

Fields:

- Help category
- Urgency
- Target volunteer count

Validation:

- Category required.
- Urgency required.
- Target volunteers must be 1 or greater.

#### Step 4: Review

Show:

- Final request preview
- Live bahay-kubo progress visual
- Save draft button
- Post request button

### Live Preview

Preview must update as the user types.

Default preview fallback values:

- Title: “Help us lift a need together”
- Category: selected category or `Labor`
- Location: selected location or “Your barangay”
- Date: selected date or “Soon”
- Urgency: selected urgency or `Medium`
- Target volunteers: selected count or 8
- Current volunteers: 0

---

## 13.4 Request Details Page

Feature folder:

```txt
src/features/request-details/
```

Files:

```txt
view/RequestDetailsView.tsx
viewmodel/useRequestDetailsViewModel.ts
model/requestDetails.model.ts
```

### ViewModel Responsibilities

- Read request ID from route params.
- Load matching request.
- Compute progress.
- Compute stage label.
- Manage volunteer modal state.
- Manage thank-you modal state.
- Manage share modal state.
- Manage planning call modal state.
- Handle volunteer commitment submit.
- Add commitment to request.
- Increase progress automatically.
- Update localStorage.
- Add notification after volunteer joins.
- Add mock comments.
- Handle completed request state.

### UI Sections

1. Side navigation
2. Back to board link
3. Request ID badge
4. Request title
5. Metadata row
6. Primary action buttons
7. Bahay-kubo progress card
8. Volunteer avatar list
9. Status/urgency/needed-by card
10. Organizer card
11. Updates and comments card
12. Volunteer commitment modal
13. Thank-you modal
14. Share modal
15. Planning call modal

### Required Actions

#### Commit to Help

- Opens volunteer modal.
- User selects contribution type, date/time, and notes.
- On submit, commitment is saved.
- Volunteer count increases.
- One bamboo pole is added.
- Toast appears.
- Thank-you modal appears.

#### Share Request

- Opens mock share modal.
- Copy mock link action.
- Shows toast.

#### Schedule Planning Call

- Opens planning call modal.
- Mock confirms planning call.
- Shows toast.

#### Add Comment

- Adds mock comment to the request comments list.
- Saves to localStorage.
- Shows toast.

---

## 13.5 Volunteer Commitment Modal

This can be part of Request Details feature or a shared component controlled by the Request Details ViewModel.

Fields:

- Contribution type
- Available date/time
- Notes

Contribution options:

- Labor
- Ride
- Items
- Fundraising
- Time
- Medical
- Food
- Other

Validation:

- Contribution type required.
- Available date/time required.
- Notes optional.

Submit behavior:

- Create `VolunteerCommitment`.
- Add it to selected request.
- Increase volunteer count by 1.
- Save commitment to global commitments.
- Save request update.
- Add notification.
- Close modal.
- Open thank-you modal.

---

## 13.6 My Commitments Page

Feature folder:

```txt
src/features/commitments/
```

Files:

```txt
view/CommitmentsView.tsx
viewmodel/useCommitmentsViewModel.ts
model/commitments.model.ts
```

### ViewModel Responsibilities

- Load current user commitments.
- Load requests created by current user.
- Load saved requests.
- Split commitments into upcoming and completed.
- Compute impact summary.
- Handle saved request removal.
- Handle mark commitment completed.

### UI Sections

1. Page heading
2. Impact summary cards
3. Upcoming commitments
4. Completed commitments
5. My posted requests
6. Saved requests
7. Empty states

### Impact Summary

Show:

- Total helped
- Hours contributed
- Acts of bayanihan
- Communities supported

---

## 13.7 Notifications Page

Feature folder:

```txt
src/features/notifications/
```

Files:

```txt
view/NotificationsView.tsx
viewmodel/useNotificationsViewModel.ts
model/notifications.model.ts
```

### ViewModel Responsibilities

- Load notifications.
- Compute unread count.
- Filter by all/unread/read.
- Mark one notification as read.
- Mark all as read.
- Persist changes to localStorage.
- Show toast after marking as read.

### UI Sections

1. Page heading
2. Unread count badge
3. Notification filters
4. Notification list
5. Mark all as read button
6. Empty state

---

## 13.8 Profile Page

Feature folder:

```txt
src/features/profile/
```

Files:

```txt
view/ProfileView.tsx
viewmodel/useProfileViewModel.ts
model/profile.model.ts
```

### ViewModel Responsibilities

- Load mock current user profile.
- Manage edit mode.
- Manage profile form state.
- Save profile changes to localStorage.
- Manage preferred area.
- Manage preferred help categories.
- Manage language toggle.
- Manage dark mode toggle.
- Persist profile, language, and theme.
- Show toast after update.

### UI Sections

1. Profile card
2. Edit profile form
3. Community preference section
4. Help category preference chips
5. Language toggle
6. Dark mode toggle
7. Privacy and safety reminder

---

## 13.9 Mock Admin Dashboard

Feature folder:

```txt
src/features/admin/
```

Files:

```txt
view/AdminDashboardView.tsx
viewmodel/useAdminDashboardViewModel.ts
model/adminDashboard.model.ts
```

### ViewModel Responsibilities

- Load all requests.
- Load admin reports.
- Compute dashboard stats.
- Filter requests by moderation status.
- Approve request.
- Hide request.
- Mark report resolved.
- Persist moderation changes.
- Show toast after admin action.

### UI Sections

1. Admin header
2. Overview counters
3. Community analytics mock cards
4. Review requests table/list
5. Reported requests list
6. User management mockup
7. Moderation status badges

### Admin Actions

- Approve request
- Hide request
- Mark request pending
- Resolve report

---

## 13.10 Login Page

Feature folder:

```txt
src/features/login/
```

Files:

```txt
view/LoginView.tsx
viewmodel/useLoginViewModel.ts
model/login.model.ts
```

Purpose:

- Mock sign-in only.
- No real authentication.
- Allows user to continue as a mock user.
- Optional role switch for demo mode:
  - User
  - Volunteer
  - Organizer
  - Admin

Behavior:

- Save selected mock user to localStorage profile.
- Navigate to `/requests` after sign-in.

---

## 14. UI Theme Tokens

Add Tailwind theme tokens or CSS variables.

### Colors

```txt
--bb-cream: #F8F3EA
--bb-cream-2: #FFFDF7
--bb-navy: #0B2D5B
--bb-navy-2: #123C73
--bb-green: #5C8A3D
--bb-green-2: #7FA85B
--bb-bamboo: #D6B16F
--bb-bamboo-light: #EFE1BF
--bb-brown: #8B5E34
--bb-gold: #D9A441
--bb-muted: #776F64
--bb-line: #E8DDCB
--bb-danger: #C95454
--bb-warning: #C7831E
--bb-success: #4F8A3D
```

### Typography

Use system fonts unless a font package already exists.

Recommended stack:

```css
font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

For hero headings, use weight and spacing instead of external decorative fonts.

### Shape and Spacing

- Cards: `rounded-3xl`
- Buttons: `rounded-2xl`
- Inputs: `rounded-2xl`
- Large sections: `py-16` desktop, `py-10` mobile
- Card padding: `p-6` desktop, `p-4` mobile
- Soft shadows only

### Background Design

Use CSS/SVG patterns:

- Bamboo leaf corner accents
- Subtle banig-inspired geometric lines
- Cream gradient washes
- Navy footer waves

Do not use cluttered background images.

---

## 15. Responsive Requirements

### Desktop

- Landing hero uses 2-column layout.
- Browse page uses content + right sidebar.
- Request details uses side nav + main content + right column.
- Create page uses form + live preview split layout.

### Tablet

- Collapse side panels below main content.
- Keep category filters horizontally scrollable.
- Cards remain large and readable.

### Mobile

- Top navigation becomes compact.
- Request cards become single-column.
- Side navigation becomes bottom or hidden menu.
- Create preview moves below form.
- Buttons stack vertically when needed.
- Touch targets minimum 44px height.

---

## 16. Accessibility Requirements

- Use semantic HTML.
- Use `button` for clickable actions.
- Use `label` for all form fields.
- Inputs must show visible focus states.
- Buttons must be keyboard accessible.
- Modal must be closable with Escape.
- Modal must have accessible title.
- Toast messages must use `aria-live`.
- Progress bars must include screen-reader text.
- Color must not be the only indicator of status.
- Respect reduced motion preferences.

---

## 17. Data Flow Summary

### Initial Load

1. App starts.
2. Storage helper checks localStorage.
3. If no data exists, seed from `mockData.ts`.
4. Pages read from storage through ViewModels.
5. Views render returned state.

### Create Request Flow

1. User opens `/create`.
2. ViewModel loads draft if available.
3. User fills multi-step form.
4. Live preview updates.
5. User saves draft or posts request.
6. If posting:
   - Validate all required fields.
   - Create `HelpRequest` object.
   - Save to localStorage.
   - Clear draft.
   - Show toast.
   - Navigate to `/requests/:id`.

### Volunteer Flow

1. User opens a request detail page.
2. User clicks “I Can Help”.
3. Modal opens.
4. User enters contribution details.
5. ViewModel validates data.
6. Commitment is saved.
7. Request volunteer count increases.
8. Bamboo pole progress updates.
9. Notification is created.
10. Toast and thank-you modal appear.

### Notification Flow

1. Notification count is computed from unread notifications.
2. User opens `/notifications`.
3. User marks one or all notifications as read.
4. localStorage updates.
5. Toast appears.

### Profile Flow

1. User opens `/profile`.
2. Profile data loads.
3. User edits profile/preferences.
4. ViewModel validates and saves changes.
5. Theme/language preference persists.
6. Toast appears.

### Admin Flow

1. Admin dashboard loads requests and reports.
2. Admin filters by moderation status.
3. Admin approves/hides/resolves items.
4. localStorage updates.
5. Status badge changes.
6. Toast appears.

---

## 18. Feature Checklist

### Landing Page

- [ ] Hero section
- [ ] Bayanihan house visual
- [ ] Simple navigation bar
- [ ] CTA buttons
- [ ] Help categories section
- [ ] Featured requests preview
- [ ] How it works section
- [ ] Community impact counter
- [ ] Minimal footer

### Browse Requests

- [ ] Request board
- [ ] Request cards
- [ ] Search requests
- [ ] Category filter
- [ ] Urgency filter
- [ ] Sort requests
- [ ] Status badge
- [ ] Empty state
- [ ] Load more button

### Create Request

- [ ] Multi-step form
- [ ] Request title input
- [ ] Description input
- [ ] Location input
- [ ] Date/time needed
- [ ] Help type selection
- [ ] Urgency selection
- [ ] Target volunteer count
- [ ] Live request preview
- [ ] Save draft
- [ ] Post request action

### Request Details

- [ ] Full request information
- [ ] Organizer information
- [ ] Needed help tags
- [ ] Volunteer count
- [ ] Progress percentage
- [ ] Bahay-kubo progress card
- [ ] Commit to help button
- [ ] Share request button
- [ ] Schedule planning call button
- [ ] Volunteer list
- [ ] Updates and comments
- [ ] Completion state

### Volunteer Features

- [ ] Commitment form
- [ ] Contribution type selection
- [ ] Available date/time
- [ ] Contribution notes
- [ ] Confirm commitment
- [ ] Automatic progress update
- [ ] Bamboo pole added
- [ ] Thank-you message

### Unique Visual Features

- [ ] Bamboo pole progress system
- [ ] House rising animation
- [ ] Progress stages
- [ ] Minimal SVG illustration
- [ ] Progress formula
- [ ] Completed visual state
- [ ] Filipino-inspired cultural elements

### Notifications

- [ ] Notification bell
- [ ] Notifications page
- [ ] Upcoming reminder
- [ ] New volunteer notification
- [ ] Request update notification
- [ ] Mark as read

### My Activity

- [ ] My commitments
- [ ] Upcoming commitments
- [ ] Completed commitments
- [ ] My posted requests
- [ ] Saved requests
- [ ] Impact summary

### Profile and Settings

- [ ] Profile page
- [ ] Edit profile
- [ ] Community preference
- [ ] Language toggle
- [ ] Dark mode toggle
- [ ] Privacy note

### Admin

- [ ] Admin dashboard
- [ ] Review requests
- [ ] Reported requests list
- [ ] Community analytics
- [ ] User management mockup
- [ ] Moderation status badges

### Technical

- [ ] Mock JSON data
- [ ] localStorage support
- [ ] Responsive design
- [ ] Reusable components
- [ ] Clean routing
- [ ] Form validation
- [ ] Toast messages
- [ ] Modal windows
- [ ] Accessible UI

---

## 19. Implementation Phases

### Phase 1 — Project Baseline- DONE

Deliver:

- Verify React + TypeScript + Tailwind project runs.
- Install or confirm `react-router-dom`.
- Add base CSS variables and theme tokens.
- Create folder structure.

Files:

- `src/main.tsx`
- `src/App.tsx`
- `src/index.css`
- `src/routes/index.tsx`

---

### Phase 2 — Core Domain Model - DONE

Deliver:

- Add shared domain types.
- Add category/status constants.
- Ensure model file has no functions.

Files:

- `src/features/bayanihan-core/model/bayanihanCore.model.ts`

---

### Phase 3 — Mock Data - DONE

Deliver:

- Add users, requests, commitments, notifications, reports, comments, updates.
- Ensure IDs are stable and readable.

Files:

- `src/data/mockData.ts`

---

### Phase 4 — Storage Helpers - DONE

Deliver:

- Read/write JSON helpers.
- Seed storage helper.
- Storage reset helper for development.
- No React imports.

Files:

- `src/shared-utils/storage.ts`
- `src/shared-utils/id.ts`
- `src/shared-utils/date.ts`
- `src/shared-utils/requestStatus.ts`
- `src/shared-utils/classNames.ts`

---

### Phase 5 — Base Shared Components DONE

Deliver:

- Button
- Card
- Badge
- Input
- Textarea
- Select
- ProgressBar

Files:

- `src/shared-components/Button/Button.tsx`
- `src/shared-components/Card/Card.tsx`
- `src/shared-components/Badge/Badge.tsx`
- `src/shared-components/Input/Input.tsx`
- `src/shared-components/Textarea/Textarea.tsx`
- `src/shared-components/Select/Select.tsx`
- `src/shared-components/ProgressBar/ProgressBar.tsx`

---

### Phase 6 — Layout Components

Deliver:

- AppShell
- TopNavigation
- SideNavigation
- SectionHeader
- StatCard

Files:

- `src/shared-components/AppShell/AppShell.tsx`
- `src/shared-components/TopNavigation/TopNavigation.tsx`
- `src/shared-components/SideNavigation/SideNavigation.tsx`
- `src/shared-components/SectionHeader/SectionHeader.tsx`
- `src/shared-components/StatCard/StatCard.tsx`

---

### Phase 7 — Toast and Modal System

Deliver:

- ToastProvider
- Toast component
- useToast hook if needed
- Modal
- ConfirmDialog

Files:

- `src/shared-components/ToastProvider/ToastProvider.tsx`
- `src/shared-components/Toast/Toast.tsx`
- `src/shared-components/Modal/Modal.tsx`
- `src/shared-components/ConfirmDialog/ConfirmDialog.tsx`

---

### Phase 8 — Bayanihan Visual Components

Deliver:

- BahayKuboProgress SVG component.
- Bamboo pole visual.
- Progress stage label.
- Completed state.
- AvatarStack.
- CategoryPill.

Files:

- `src/shared-components/BahayKuboProgress/BahayKuboProgress.tsx`
- `src/shared-components/AvatarStack/AvatarStack.tsx`
- `src/shared-components/CategoryPill/CategoryPill.tsx`

---

### Phase 9 — Request Card and Empty State

Deliver:

- RequestCard matching reference design.
- EmptyState.
- Small progress preview.

Files:

- `src/shared-components/RequestCard/RequestCard.tsx`
- `src/shared-components/EmptyState/EmptyState.tsx`

---

### Phase 10 — Landing Page

Deliver:

- Landing MVVM files.
- Hero section.
- Category rail.
- Featured requests.
- Impact stats.
- How it works.
- Footer.

Files:

- `src/features/landing/view/LandingView.tsx`
- `src/features/landing/viewmodel/useLandingViewModel.ts`
- `src/features/landing/model/landing.model.ts`

---

### Phase 11 — Browse Requests Page

Deliver:

- Search/filter/sort/load more.
- Request board UI.
- Right-side impact panel.
- Empty state.

Files:

- `src/features/browse-requests/view/BrowseRequestsView.tsx`
- `src/features/browse-requests/viewmodel/useBrowseRequestsViewModel.ts`
- `src/features/browse-requests/model/browseRequests.model.ts`
- `src/shared-components/FilterBar/FilterBar.tsx`

---

### Phase 12 — Create Request Page

Deliver:

- Multi-step form.
- Validation.
- Draft save/load.
- Live preview.
- Post request action.
- Redirect to details.

Files:

- `src/features/create-request/view/CreateRequestView.tsx`
- `src/features/create-request/viewmodel/useCreateRequestViewModel.ts`
- `src/features/create-request/model/createRequest.model.ts`
- `src/shared-components/Stepper/Stepper.tsx`

---

### Phase 13 — Request Details Page

Deliver:

- Detail layout.
- Main progress card.
- Volunteer list.
- Status card.
- Updates/comments.
- Share modal.
- Planning call modal.

Files:

- `src/features/request-details/view/RequestDetailsView.tsx`
- `src/features/request-details/viewmodel/useRequestDetailsViewModel.ts`
- `src/features/request-details/model/requestDetails.model.ts`

---

### Phase 14 — Volunteer Commitment Flow

Deliver:

- Volunteer modal.
- Form validation.
- Commitment save.
- Progress update.
- Thank-you modal.
- Notification creation.

Files:

- Update request-details ViewModel and View.
- Use shared Modal and Toast.

---

### Phase 15 — My Commitments Page

Deliver:

- Upcoming commitments.
- Completed commitments.
- My posted requests.
- Saved requests.
- Impact summary.

Files:

- `src/features/commitments/view/CommitmentsView.tsx`
- `src/features/commitments/viewmodel/useCommitmentsViewModel.ts`
- `src/features/commitments/model/commitments.model.ts`

---

### Phase 16 — Notifications Page

Deliver:

- Notification list.
- Read/unread filters.
- Mark one as read.
- Mark all as read.
- Persist to localStorage.

Files:

- `src/features/notifications/view/NotificationsView.tsx`
- `src/features/notifications/viewmodel/useNotificationsViewModel.ts`
- `src/features/notifications/model/notifications.model.ts`

---

### Phase 17 — Profile Page

Deliver:

- View profile.
- Edit profile.
- Preferred categories.
- Language toggle.
- Dark mode toggle.
- Privacy note.

Files:

- `src/features/profile/view/ProfileView.tsx`
- `src/features/profile/viewmodel/useProfileViewModel.ts`
- `src/features/profile/model/profile.model.ts`

---

### Phase 18 — Admin Dashboard

Deliver:

- Overview metrics.
- Review request list.
- Reported request list.
- User management mockup.
- Moderation actions.
- Persist changes.

Files:

- `src/features/admin/view/AdminDashboardView.tsx`
- `src/features/admin/viewmodel/useAdminDashboardViewModel.ts`
- `src/features/admin/model/adminDashboard.model.ts`

---

### Phase 19 — Mock Login Page

Deliver:

- Mock sign-in page.
- Role switch.
- Save selected user.
- Navigate to requests.

Files:

- `src/features/login/view/LoginView.tsx`
- `src/features/login/viewmodel/useLoginViewModel.ts`
- `src/features/login/model/login.model.ts`

---

### Phase 20 — Routing and ROUTES.md

Deliver:

- Final lazy routes.
- Loading fallback.
- 404 fallback if desired.
- Updated route documentation table.

Files:

- `src/routes/index.tsx`
- `src/docs/ROUTES.md`

---

### Phase 21 — Responsive Polish

Deliver:

- Mobile navigation.
- Responsive grids.
- Scrollable filters.
- Mobile-friendly forms.
- Touch-friendly buttons.

---

### Phase 22 — Accessibility Polish

Deliver:

- Keyboard testing.
- Focus states.
- Modal accessibility.
- Form labels.
- Toast `aria-live`.
- Progress screen-reader text.

---

### Phase 23 — Visual Polish

Deliver:

- Bamboo corner accents.
- Better shadows.
- Better card spacing.
- House rising animation.
- Completed state polish.
- Consistent icon style.

---

### Phase 24 — Final QA

Deliver:

- Run TypeScript build.
- Check all routes.
- Check localStorage persistence.
- Check create request flow.
- Check volunteer flow.
- Check notifications.
- Check profile update.
- Check admin actions.
- Fix broken imports.

---

## 20. File-by-File Output Requirements

When implementing, output code by file path.

Each file must be formatted like:

```md
### src/features/landing/view/LandingView.tsx
```tsx
// code here
```
```

The final response after implementation must end with the updated `ROUTES.md` table.

---

## 21. Code Quality Rules

- Use strict TypeScript.
- Use named exports only unless existing project requires default exports for lazy loading.
- Keep Views dumb.
- Keep Models pure.
- Keep business logic in ViewModels.
- Avoid duplicate UI code.
- Avoid giant components.
- Prefer readable props over hidden logic.
- Do not use backend calls.
- Do not use fake API promises unless simulating loading state is necessary.
- Use localStorage safely with JSON parse fallback.
- Use accessible buttons and labels.
- Avoid emojis; use icons or SVG shapes.
- No cluttered design.
- Do not copy external images. Use custom SVG/CSS illustrations.

---

## 22. Route Registry Target

The route registry should use this structure:

```tsx
import { lazy, Suspense } from "react"
import { Routes, Route } from "react-router-dom"

const LandingView = lazy(() => import("../features/landing/view/LandingView"))
const BrowseRequestsView = lazy(() => import("../features/browse-requests/view/BrowseRequestsView"))
const RequestDetailsView = lazy(() => import("../features/request-details/view/RequestDetailsView"))
const CreateRequestView = lazy(() => import("../features/create-request/view/CreateRequestView"))
const CommitmentsView = lazy(() => import("../features/commitments/view/CommitmentsView"))
const NotificationsView = lazy(() => import("../features/notifications/view/NotificationsView"))
const ProfileView = lazy(() => import("../features/profile/view/ProfileView"))
const AdminDashboardView = lazy(() => import("../features/admin/view/AdminDashboardView"))
const LoginView = lazy(() => import("../features/login/view/LoginView"))

export function AppRoutes() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--bb-cream)] p-6">Loading Bayanihan Board...</div>}>
      <Routes>
        <Route path="/" element={<LandingView />} />
        <Route path="/requests" element={<BrowseRequestsView />} />
        <Route path="/requests/:id" element={<RequestDetailsView />} />
        <Route path="/create" element={<CreateRequestView />} />
        <Route path="/commitments" element={<CommitmentsView />} />
        <Route path="/notifications" element={<NotificationsView />} />
        <Route path="/profile" element={<ProfileView />} />
        <Route path="/admin" element={<AdminDashboardView />} />
        <Route path="/login" element={<LoginView />} />
      </Routes>
    </Suspense>
  )
}
```

If using named exports only, configure lazy imports like this:

```tsx
const LandingView = lazy(() =>
  import("../features/landing/view/LandingView").then((module) => ({
    default: module.LandingView,
  })),
)
```

Use the named-export approach if the project standard requires named exports only.

---

## 23. ROUTES.md Content

Create or update:

```txt
src/docs/ROUTES.md
```

Use this exact table format:

| Page            | Path          | Component                                             | Feature Folder             | Auth Required |
|-----------------|---------------|-------------------------------------------------------|----------------------------|---------------|
| Landing         | /             | features/landing/view/LandingView                     | features/landing           | No            |
| Browse Requests | /requests     | features/browse-requests/view/BrowseRequestsView      | features/browse-requests   | No            |
| Request Details | /requests/:id | features/request-details/view/RequestDetailsView      | features/request-details   | No            |
| Create Request  | /create       | features/create-request/view/CreateRequestView        | features/create-request    | No            |
| My Commitments  | /commitments  | features/commitments/view/CommitmentsView             | features/commitments       | No            |
| Notifications   | /notifications| features/notifications/view/NotificationsView         | features/notifications     | No            |
| Profile         | /profile      | features/profile/view/ProfileView                     | features/profile           | No            |
| Admin Dashboard | /admin        | features/admin/view/AdminDashboardView                | features/admin             | No            |
| Login           | /login        | features/login/view/LoginView                         | features/login             | No            |

---

## 24. Final Implementation Prompt For Coding Agent

Use this prompt when asking an AI coding agent to implement the project:

```txt
You are an expert React + TypeScript frontend architect and UI/UX designer.

Build Bayanihan Board as a frontend-only web application using React, TypeScript, Tailwind CSS, React Router DOM v6+, localStorage, mock JSON data, reusable components, responsive design, accessible UI, toast messages, modal windows, and strict MVVM architecture.

Follow the PLAN.md exactly.

Architecture rules:
- Views are dumb JSX only and call their ViewModel hook.
- ViewModels own state, effects, derived values, persistence, and event handlers.
- Models contain only TypeScript types, interfaces, enums, and constants. No functions or hooks.
- Shared components accept props only and are reusable.
- Routes are centralized in src/routes/index.tsx using React.lazy and Suspense.

Design requirements:
- Minimalist, warm, Filipino-inspired, clean, and unique.
- Use cream background, deep navy, bamboo green, bamboo beige, warm brown, and soft yellow.
- Avoid generic layouts and too much text.
- Use soft cards, rounded corners, subtle shadows, and bamboo/bahay-kubo visual language.
- Use custom SVG/CSS illustrations instead of external images.
- Main signature visual: bahay-kubo progress system where every volunteer adds one bamboo pole and the house rises.

Build all pages:
- Landing Page
- Browse Requests Page
- Create Help Request Page
- Request Details Page
- Volunteer Commitment Modal
- My Commitments Page
- Notifications Page
- Profile Page
- Mock Admin Dashboard
- Mock Login Page

Implement all localStorage persistence:
- Requests
- Drafts
- Commitments
- Notifications
- Saved requests
- User profile
- Theme
- Language
- Admin reports

Implement the full volunteer flow:
- User clicks I Can Help
- Modal opens
- User submits contribution details
- Commitment saves
- Volunteer count increases
- Bamboo pole appears
- Progress updates
- Notification is created
- Toast appears
- Thank-you modal appears

End the implementation response with the updated ROUTES.md table in the exact format required by PLAN.md.
```

---

## 25. Definition of Done

The project is complete when:

- All required routes work.
- All pages render without runtime errors.
- The UI visually matches the warm Filipino-inspired references.
- The app is not generic or cluttered.
- Request creation works and persists.
- Draft saving works and persists.
- Request browsing search/filter/sort works.
- Volunteer commitment works and persists.
- Bahay-kubo progress updates after volunteering.
- Notifications can be marked as read.
- Profile updates persist.
- Admin actions persist.
- Dark mode preference persists.
- Responsive layout works on desktop, tablet, and mobile.
- TypeScript build passes.
- `src/docs/ROUTES.md` is updated.
```
