import { Search } from "lucide-react"
import type { HelpCategory, Urgency } from "../../features/bayanihan-core/model/bayanihanCore.model"
import { HELP_CATEGORIES, URGENCY_LEVELS } from "../../features/bayanihan-core/model/bayanihanCore.model"
import { CategoryPill } from "../CategoryPill/CategoryPill"

interface FilterBarProps {
  query: string
  onQueryChange: (q: string) => void
  category: HelpCategory | "All"
  onCategoryChange: (c: HelpCategory | "All") => void
  urgency: Urgency | "All"
  onUrgencyChange: (u: Urgency | "All") => void
  sort: string
  onSortChange: (s: string) => void
  sortOptions: { label: string; value: string }[]
}

export function FilterBar({
  category, onCategoryChange, onQueryChange, onSortChange, onUrgencyChange, query, sort, sortOptions, urgency,
}: FilterBarProps) {
  return (
    <section className="bg-[var(--bb-navy)] text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <p className="text-sm font-bold text-[var(--bb-yellow)]">Community request board</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Let&rsquo;s help each other.</h1>

        <div className="mt-8 grid gap-3 rounded-2xl bg-white p-3 text-[var(--bb-navy)] shadow-xl sm:grid-cols-[1fr_auto_auto]">
          <label className="flex items-center gap-3 px-3">
            <Search size={20} />
            <span className="sr-only">Search requests</span>
            <input
              className="min-h-12 w-full bg-transparent outline-none"
              placeholder="Search a need or barangay"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
            />
          </label>

          <select
            className="rounded-xl bg-[var(--bb-cream)] px-4 text-sm font-bold"
            value={urgency}
            onChange={(e) => onUrgencyChange(e.target.value as Urgency | "All")}
            aria-label="Filter by urgency"
          >
            <option value="All">All urgency</option>
            {URGENCY_LEVELS.map((level) => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>

          <select
            className="rounded-xl bg-[var(--bb-cream)] px-4 text-sm font-bold"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort requests"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div className="mt-7 flex max-w-full gap-2 overflow-x-auto pb-2">
          <CategoryPill
            active={category === "All"}
            onClick={() => onCategoryChange("All")}
          >
            All needs
          </CategoryPill>
          {HELP_CATEGORIES.map((item) => (
            <CategoryPill
              key={item}
              active={category === item}
              onClick={() => onCategoryChange(item)}
            >
              {item}
            </CategoryPill>
          ))}
        </div>
      </div>
    </section>
  )
}
