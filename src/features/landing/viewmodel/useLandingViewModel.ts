import { mockRequests, mockCommitments } from "../../../data/mockData"
import { HELP_CATEGORIES } from "../../bayanihan-core/model/bayanihanCore.model"
import type { HelpCategory, HelpRequest } from "../../bayanihan-core/model/bayanihanCore.model"
import type { LandingStats } from "../model/landing.model"

export interface LandingViewModel {
  categories: HelpCategory[]
  featuredRequests: HelpRequest[]
  stats: LandingStats
}

export function useLandingViewModel(): LandingViewModel {
  const featured = mockRequests.filter(
    (r) => r.moderationStatus === "Approved" && r.status !== "Completed"
  ).slice(0, 3)

  const stats: LandingStats = {
    neighborsLifted: mockCommitments.filter((c) => c.completed).length + 126,
    activeRequests: mockRequests.filter((r) => r.status !== "Completed").length,
    totalCommitments: mockCommitments.filter((c) => !c.completed).length,
  }

  return { categories: HELP_CATEGORIES.slice(0, 7), featuredRequests: featured, stats }
}
