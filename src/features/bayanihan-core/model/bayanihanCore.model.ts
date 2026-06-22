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
