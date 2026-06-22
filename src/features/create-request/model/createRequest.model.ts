import type { HelpCategory, Urgency } from "../../bayanihan-core/model/bayanihanCore.model"

export type CreateRequestStep = 1 | 2 | 3 | 4

export interface CreateRequestFormData {
  title: string
  description: string
  location: string
  dateNeeded: string
  category: HelpCategory
  urgency: Urgency
  targetVolunteers: number
}

export const STEP_LABELS: string[] = [
  "Kind of help",
  "Tell the story",
  "Time and place",
  "Review",
]

export const INITIAL_FORM_DATA: CreateRequestFormData = {
  title: "",
  description: "",
  location: "",
  dateNeeded: "",
  category: "Labor",
  urgency: "Medium",
  targetVolunteers: 4,
}
