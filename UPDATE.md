# Bayanihan Board — Updates & Changelog

This document tracks the incremental features, components, and pages pushed to the repository based on the project implementation plan.

## Latest Push Updates (Phase 1-6 Merged)

The following feature branches have been merged and pushed to `main`:

### 1. `setup/mvvm-routing-types-storage` (`feature/base-shared-components`)
- **Added:** Initial MVVM layer foundation.
- **Added:** Global Types, local storage helpers, and mock JSON data for requests, users, and notifications.
- **Added:** React Router central routing configuration.

### 2. `feature/shared-bayanihan-ui-components` (`feature/layout-components` & `feature/toast-modal-system`)
- **Added:** Global AppShell Layout with responsive Top Navigation and Side Navigation.
- **Added:** Core UI elements (`Button`, `Card`, `Badge`, `CategoryPill`, `Input`, `Select`, `Textarea`).
- **Added:** `ToastProvider` and `Modal` context system for globally accessible notifications and dialogs.

### 3. `feature/bahay-kubo-visuals` (`feature/bayanihan-visual-components`)
- **Added:** `BahayKuboProgress` custom signature component displaying house lifting based on volunteer progress.
- **Added:** `AvatarStack` and `ProgressBar` for visual feedback on community impact.

### 4. `feature/landing-page-ui` (`feature/landing-page`)
- **Added:** Hero Section with active metrics ("HOUSE IS RISING" demo card).
- **Added:** Category ribbon and "Ways to help" rail.
- **Added:** "Let's help each other" active requests simplified cards list.
- **Added:** 3-Step "Post, Join, Lift" explainer section.

### 5. `feature/request-board-search-filter` (`feature/browse-requests-page`)
- **Added:** Full `BrowseRequestsView` with live search and location filters.
- **Added:** Category filter pills (Labor, Ride, Items, Medical, etc.).
- **Added:** Right-side Community Impact counter panel.

### 6. `feature/create-request-multistep-form` (`feature/create-request-flow`)
- **Added:** `CreateRequestView` showing an interactive 5-step stepper.
- **Added:** Real-time live preview of the Help Request card and Bahay-Kubo lifting progress.
- **Added:** Full validation handling using `useCreateRequestViewModel`.

### 7. `feature/request-details-volunteer-flow` (`feature/request-details-page`)
- **Added:** Dedicated `RequestDetailsView` showing detailed metadata and status.
- **Added:** Massive `BahayKuboProgress` interaction block highlighting required poles and volunteers.
- **Added:** Right-sidebar components mapping "Status", "Needed By", and "Updates" comments list.
- **Added:** Final polish and responsive visual QA for spacing and styling consistency matching `bayanihan_board_request_details.png`.

---

**All changes conform to MVVM rules and the `bayanihan-board` specific design language guidelines (Cream, Navy, Bamboo Green palette).**
