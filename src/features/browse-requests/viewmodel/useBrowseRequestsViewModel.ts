import { useDeferredValue, useMemo, useState } from "react"
import { mockRequests } from "../../../data/mockData"
import { HELP_CATEGORIES, type HelpCategory, type Urgency } from "../../bayanihan-core/model/bayanihanCore.model"
import { readStorage, STORAGE_KEYS, writeStorage } from "../../../lib/storage"

export function useBrowseRequestsViewModel() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<HelpCategory | "All">("All")
  const [sort, setSort] = useState("newest")
  const [urgency, setUrgency] = useState<Urgency | "All">("All")
  const [visible, setVisible] = useState(6)
  const [saved, setSaved] = useState<string[]>(() => readStorage(STORAGE_KEYS.saved, []))
  const deferredQuery = useDeferredValue(query)
  const requests = useMemo(() => readStorage(STORAGE_KEYS.requests, mockRequests), [])
  const matchingRequests = useMemo(() => requests.filter((request) => {
    const text = `${request.title} ${request.location} ${request.category}`.toLowerCase()
    return text.includes(deferredQuery.toLowerCase()) && (category === "All" || request.category === category) && (urgency === "All" || request.urgency === urgency) && request.moderationStatus !== "Hidden"
  }).toSorted((a,b) => sort === "urgent" ? (["Urgent","High","Medium","Low"].indexOf(a.urgency)-["Urgent","High","Medium","Low"].indexOf(b.urgency)) : sort === "progress" ? (b.currentVolunteers/b.targetVolunteers)-(a.currentVolunteers/a.targetVolunteers) : b.createdAt.localeCompare(a.createdAt)), [category,deferredQuery,requests,sort,urgency])
  const filteredRequests = matchingRequests.slice(0,visible)
  const toggleSaved = (id: string) => setSaved((current) => { const next = current.includes(id) ? current.filter((item) => item !== id) : [...current,id]; writeStorage(STORAGE_KEYS.saved,next); return next })
  return { categories: HELP_CATEGORIES, category, filteredRequests, hasMore: matchingRequests.length > visible, query, saved, setCategory, setQuery, setSort, setUrgency, showMore: () => setVisible((value)=>value+6), sort, toggleSaved, total: requests.length, urgency }
}
