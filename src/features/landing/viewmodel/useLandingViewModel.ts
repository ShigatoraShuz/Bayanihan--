import { mockRequests } from "../../../data/mockData"
import { HELP_CATEGORIES } from "../../bayanihan-core/model/bayanihanCore.model"

export function useLandingViewModel() {
  return { categories: HELP_CATEGORIES.slice(0, 7), featuredRequests: mockRequests.filter((request) => request.moderationStatus === "Approved" && request.status !== "Completed").slice(0, 3) }
}
