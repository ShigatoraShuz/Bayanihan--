export type SortOption = "newest" | "urgent" | "most-volunteers" | "almost-complete"

export const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: "Newest first", value: "newest" },
  { label: "Urgent first", value: "urgent" },
  { label: "Most volunteers", value: "most-volunteers" },
  { label: "Almost complete", value: "almost-complete" },
]

export interface BrowseStats {
  totalRequests: number
  activeRequests: number
  totalVolunteers: number
  categoriesCovered: number
}
