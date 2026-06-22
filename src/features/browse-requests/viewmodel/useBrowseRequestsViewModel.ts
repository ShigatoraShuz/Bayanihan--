import { useDeferredValue, useMemo, useState } from "react"
import { mockRequests } from "../../../data/mockData"
import { HELP_CATEGORIES, type HelpCategory, type HelpRequest, type Urgency } from "../../bayanihan-core/model/bayanihanCore.model"
import { readStorage, STORAGE_KEYS, writeStorage } from "../../../lib/storage"
import type { BrowseStats, SortOption } from "../model/browseRequests.model"

const urgencyRank: Record<Urgency, number> = { Urgent: 0, High: 1, Medium: 2, Low: 3 }

function sortRequests(requests: HelpRequest[], sort: SortOption): HelpRequest[] {
  return [...requests].sort((a, b) => {
    if (sort === "newest") return b.createdAt.localeCompare(a.createdAt)
    if (sort === "urgent") return urgencyRank[a.urgency] - urgencyRank[b.urgency]
    if (sort === "most-volunteers") return b.currentVolunteers - a.currentVolunteers
    const aPct = a.currentVolunteers / a.targetVolunteers
    const bPct = b.currentVolunteers / b.targetVolunteers
    if (aPct >= 1 && bPct >= 1) return 0
    if (aPct >= 1) return 1
    if (bPct >= 1) return -1
    return bPct - aPct
  })
}

export interface BrowseRequestsViewModel {
  categories: HelpCategory[]
  category: HelpCategory | "All"
  filteredRequests: HelpRequest[]
  hasMore: boolean
  query: string
  saved: string[]
  sort: SortOption
  stats: BrowseStats
  urgency: Urgency | "All"
  setCategory: (c: HelpCategory | "All") => void
  setQuery: (q: string) => void
  setSort: (s: string) => void
  setUrgency: (u: Urgency | "All") => void
  showMore: () => void
  toggleSaved: (id: string) => void
}

export function useBrowseRequestsViewModel(): BrowseRequestsViewModel {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<HelpCategory | "All">("All")
  const [sort, setSort] = useState<SortOption>("newest")
  const [urgency, setUrgency] = useState<Urgency | "All">("All")
  const [visible, setVisible] = useState(6)
  const [saved, setSaved] = useState<string[]>(() => readStorage(STORAGE_KEYS.saved, []))
  const deferredQuery = useDeferredValue(query)

  const requests = useMemo(() => readStorage(STORAGE_KEYS.requests, mockRequests), [])

  const filtered = useMemo(() => {
    const text = deferredQuery.toLowerCase()
    return requests.filter((r) => {
      const match = `${r.title} ${r.location} ${r.category}`.toLowerCase().includes(text)
      return match && (category === "All" || r.category === category) && (urgency === "All" || r.urgency === urgency) && r.moderationStatus !== "Hidden"
    })
  }, [category, deferredQuery, requests, urgency])

  const sorted = useMemo(() => sortRequests(filtered, sort), [filtered, sort])

  const filteredRequests = sorted.slice(0, visible)

  const stats: BrowseStats = useMemo(() => {
    const active = requests.filter((r) => r.status !== "Completed")
    const categories = new Set(active.map((r) => r.category))
    const totalVolunteers = active.reduce((sum, r) => sum + r.currentVolunteers, 0)
    return {
      totalRequests: requests.length,
      activeRequests: active.length,
      totalVolunteers,
      categoriesCovered: categories.size,
    }
  }, [requests])

  const toggleSaved = (id: string) => {
    setSaved((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
      writeStorage(STORAGE_KEYS.saved, next)
      return next
    })
  }

  return {
    categories: HELP_CATEGORIES,
    category,
    filteredRequests,
    hasMore: sorted.length > visible,
    query,
    saved,
    sort,
    stats,
    urgency,
    setCategory,
    setQuery,
    setSort: (s) => setSort(s as SortOption),
    setUrgency: (u) => setUrgency(u as Urgency | "All"),
    showMore: () => setVisible((v) => v + 6),
    toggleSaved,
  }
}
