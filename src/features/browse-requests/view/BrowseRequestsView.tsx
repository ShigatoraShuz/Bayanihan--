import { SlidersHorizontal, Plus } from "lucide-react"
import { AppShell } from "../../../shared-components/AppShell/AppShell"
import { Button, ButtonLink } from "../../../shared-components/Button/Button"
import { EmptyState } from "../../../shared-components/EmptyState/EmptyState"
import { FilterBar } from "../../../shared-components/FilterBar/FilterBar"
import { RequestCard } from "../../../shared-components/RequestCard/RequestCard"
import { SORT_OPTIONS } from "../model/browseRequests.model"
import { useBrowseRequestsViewModel } from "../viewmodel/useBrowseRequestsViewModel"

export function BrowseRequestsView() {
  const vm = useBrowseRequestsViewModel()

  return (
    <AppShell navVariant="dark">
      <FilterBar
        query={vm.query}
        onQueryChange={vm.setQuery}
        category={vm.category}
        onCategoryChange={vm.setCategory}
      />

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-[1fr_320px] lg:px-8">
        <section className="min-w-0">
          <div className="flex items-center justify-between mb-4 px-2">
            <span className="text-[var(--bb-navy)] font-bold text-sm">12 requests</span>
            <div className="flex items-center gap-2 text-[var(--bb-navy)] text-sm font-medium">
              <span className="text-[var(--bb-muted)]">Sort:</span>
              <select 
                className="bg-transparent font-bold outline-none cursor-pointer"
                value={vm.sort}
                onChange={(e) => vm.setSort(e.target.value)}
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            {vm.filteredRequests.length ? (
              vm.filteredRequests.map((request) => (
                <RequestCard
                  key={request.id}
                  request={request}
                  isSaved={vm.saved.includes(request.id)}
                  onSave={vm.toggleSaved}
                />
              ))
            ) : (
              <EmptyState
                icon={<SlidersHorizontal size={32} />}
                title="No matching requests"
                message="Try another category or search term."
              />
            )}
          </div>

          {vm.hasMore ? (
            <Button className="mt-8 w-full bg-[var(--bb-surface)] text-[var(--bb-navy)] hover:bg-[var(--bb-cream)] border-none font-bold" variant="outline" onClick={vm.showMore}>
              Load more
            </Button>
          ) : null}
        </section>

        <aside className="space-y-5">
          <div className="woven-panel">
            <p className="text-sm font-bold text-[var(--bb-green)]">Community pulse</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <strong className="block text-3xl font-black">{vm.stats.activeRequests}</strong>
                <p className="text-xs text-[var(--bb-muted)]">active requests</p>
              </div>
              <div>
                <strong className="block text-3xl font-black">{vm.stats.totalVolunteers}</strong>
                <p className="text-xs text-[var(--bb-muted)]">volunteers engaged</p>
              </div>
              <div>
                <strong className="block text-3xl font-black">{vm.stats.totalRequests}</strong>
                <p className="text-xs text-[var(--bb-muted)]">total requests</p>
              </div>
              <div>
                <strong className="block text-3xl font-black">{vm.stats.categoriesCovered}</strong>
                <p className="text-xs text-[var(--bb-muted)]">help categories</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-[var(--bb-navy)] p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl font-black">See a need?<br/>Post a request.</h2>
              <ButtonLink
                className="mt-8 w-full bg-[var(--bb-green)] text-white hover:bg-[#4a6142] border border-transparent shadow-md font-bold py-3 rounded-xl flex items-center justify-center gap-2"
                to="/create"
              >
                <Plus size={18} />
                Post a Request
              </ButtonLink>
            </div>
            {/* Minimal bamboo aesthetic in background */}
            <div className="absolute right-[-20px] bottom-[-20px] opacity-30 text-[var(--bb-green)]">
              <svg width="120" height="150" viewBox="0 0 40 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="0" width="6" height="100" rx="3" />
                <rect x="25" y="20" width="6" height="80" rx="3" />
                <rect x="8" y="30" width="10" height="2" />
                <rect x="8" y="70" width="10" height="2" />
                <rect x="23" y="50" width="10" height="2" />
              </svg>
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  )
}
