import { SlidersHorizontal } from "lucide-react"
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
    <AppShell>
      <FilterBar
        query={vm.query}
        onQueryChange={vm.setQuery}
        category={vm.category}
        onCategoryChange={vm.setCategory}
        urgency={vm.urgency}
        onUrgencyChange={vm.setUrgency}
        sort={vm.sort}
        onSortChange={vm.setSort}
        sortOptions={SORT_OPTIONS}
      />

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-[1fr_280px] lg:px-8">
        <section className="min-w-0">
          <div className="rounded-[2rem] bg-[var(--bb-surface)] px-5 sm:px-7">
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
            <Button className="mt-6 w-full" variant="ghost" onClick={vm.showMore}>
              Load more requests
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

          <div className="rounded-[2rem] bg-[var(--bb-green)] p-6 text-white">
            <h2 className="text-2xl font-black">Need a hand?</h2>
            <p className="mt-3 text-sm leading-6 text-white/75">
              Post a clear request and let your neighbors rally around it.
            </p>
            <ButtonLink
              className="mt-6 w-full bg-[var(--bb-yellow)] text-[var(--bb-navy)] hover:bg-[#e5c459]"
              to="/create"
            >
              Post a request
            </ButtonLink>
          </div>
        </aside>
      </div>
    </AppShell>
  )
}
