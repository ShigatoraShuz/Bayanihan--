import { Search } from "lucide-react"
import type { HelpCategory } from "../../features/bayanihan-core/model/bayanihanCore.model"
import { HELP_CATEGORIES } from "../../features/bayanihan-core/model/bayanihanCore.model"

interface FilterBarProps {
  query: string
  onQueryChange: (q: string) => void
  category: HelpCategory | "All"
  onCategoryChange: (c: HelpCategory | "All") => void
}

export function FilterBar({
  category, onCategoryChange, onQueryChange, query
}: FilterBarProps) {
  return (
    <section className="bg-[var(--bb-cream)] border-b border-[var(--bb-border)]">
      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
        
        {/* Left Side: Title */}
        <div className="flex-1">
          <h1 className="text-5xl font-black tracking-tight text-[var(--bb-navy)] leading-[1.1]">
            Let&rsquo;s help <span className="text-[var(--bb-green)]">each other.</span>
          </h1>
          <p className="mt-3 text-lg font-medium text-[var(--bb-muted)]">
            Find requests in your community.
          </p>
        </div>

        {/* Right Side: Search and Filters */}
        <div className="flex-[1.5] flex flex-col gap-4">
          <div className="flex items-center bg-white rounded-full border border-[var(--bb-border)] px-4 py-2 shadow-sm">
            <Search size={20} className="text-[var(--bb-muted)]" />
            <input
              className="flex-1 min-h-[40px] bg-transparent outline-none px-3 text-[var(--bb-navy)] placeholder:text-[var(--bb-muted)]"
              placeholder="Search requests, needs, or locations..."
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
            />
            <div className="h-6 w-[1px] bg-[var(--bb-border)] mx-2"></div>
            <select
              className="bg-transparent text-sm font-bold text-[var(--bb-navy)] outline-none pr-2 cursor-pointer"
              defaultValue="San Pablo City"
              aria-label="Location"
            >
              <option value="San Pablo City">San Pablo City</option>
              <option value="All Locations">All Locations</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-2 justify-end">
            <button
              onClick={() => onCategoryChange("All")}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${category === "All" ? "bg-[var(--bb-navy)] text-white" : "bg-white text-[var(--bb-navy)] border border-[var(--bb-border)] hover:border-[var(--bb-navy)]"}`}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
              All
            </button>
            {HELP_CATEGORIES.slice(0, 6).map((item) => (
              <button
                key={item}
                onClick={() => onCategoryChange(item)}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${category === item ? "bg-[var(--bb-navy)] text-white" : "bg-white text-[var(--bb-navy)] border border-[var(--bb-border)] hover:border-[var(--bb-navy)]"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
