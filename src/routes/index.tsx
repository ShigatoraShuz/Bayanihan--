import { lazy, Suspense } from "react"
import { Route, Routes } from "react-router-dom"

const LandingView = lazy(() => import("../features/landing/view/LandingView").then((module) => ({ default: module.LandingView })))
const BrowseRequestsView = lazy(() => import("../features/browse-requests/view/BrowseRequestsView").then((module) => ({ default: module.BrowseRequestsView })))
const RequestDetailsView = lazy(() => import("../features/request-details/view/RequestDetailsView").then((module) => ({ default: module.RequestDetailsView })))
const CreateRequestView = lazy(() => import("../features/create-request/view/CreateRequestView").then((module) => ({ default: module.CreateRequestView })))
const CommitmentsView = lazy(() => import("../features/commitments/view/CommitmentsView").then((module) => ({ default: module.CommitmentsView })))
const NotificationsView = lazy(() => import("../features/notifications/view/NotificationsView").then((module) => ({ default: module.NotificationsView })))
const ProfileView = lazy(() => import("../features/profile/view/ProfileView").then((module) => ({ default: module.ProfileView })))
const AdminDashboardView = lazy(() => import("../features/admin/view/AdminDashboardView").then((module) => ({ default: module.AdminDashboardView })))
const LoginView = lazy(() => import("../features/login/view/LoginView").then((module) => ({ default: module.LoginView })))

export function AppRoutes() {
  return (
    <Suspense fallback={<main className="grid min-h-screen place-items-center bg-[var(--bb-cream)] p-6 text-[var(--bb-navy)]">Loading Bayanihan Board...</main>}>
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
