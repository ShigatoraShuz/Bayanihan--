import { ArrowRight, Clock, HandHeart, Heart, PackageOpen, Stethoscope, Utensils, Wrench } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { AppShell } from "../../../shared-components/AppShell/AppShell"
import { BahayKuboProgress } from "../../../shared-components/BahayKuboProgress/BahayKuboProgress"
import { ButtonLink } from "../../../shared-components/Button/Button"
import { RequestCard } from "../../../shared-components/RequestCard/RequestCard"
import { SectionHeader } from "../../../shared-components/SectionHeader/SectionHeader"
import { useLandingViewModel } from "../viewmodel/useLandingViewModel"

const categoryIcons: Record<string, LucideIcon> = {
  Labor: Wrench,
  Ride: HandHeart,
  Items: PackageOpen,
  Medical: Stethoscope,
  Fundraising: Heart,
  Time: Clock,
  Food: Utensils,
}

export function LandingView() {
  const vm = useLandingViewModel()

  return (
    <AppShell>
      <section className="relative overflow-hidden border-b border-[var(--bb-border)]">
        <div className="habi-corner habi-corner-right" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:px-8 lg:py-24">
          <div>
            <p className="mb-5 text-sm font-black uppercase tracking-[.18em] text-[var(--bb-green)]">
              Neighbors helping neighbors
            </p>
            <h1 className="max-w-xl text-5xl font-black leading-[.98] tracking-[-.05em] text-[var(--bb-navy)] sm:text-6xl lg:text-7xl">
              Lift together.<br />
              <span className="text-[var(--bb-green)]">Rise together.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-[var(--bb-muted)]">
              Find a need nearby, offer what you can, and watch every small act lift the whole community.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/create">
                I need help <ArrowRight size={17} />
              </ButtonLink>
              <ButtonLink to="/requests" variant="ghost">
                I can help
              </ButtonLink>
            </div>
            <div className="mt-10 flex gap-8 border-t border-[var(--bb-border)] pt-6">
              <div>
                <strong className="text-2xl font-black">{vm.stats.neighborsLifted}</strong>
                <p className="text-xs text-[var(--bb-muted)]">neighbors lifted</p>
              </div>
              <div>
                <strong className="text-2xl font-black">{vm.stats.activeRequests}</strong>
                <p className="text-xs text-[var(--bb-muted)]">active requests</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <BahayKuboProgress currentVolunteers={6} targetVolunteers={10} />
            <div className="absolute -bottom-4 left-5 rounded-2xl bg-[var(--bb-navy)] px-5 py-4 text-white shadow-xl">
              <p className="text-xs text-white/60">Bamboo poles added</p>
              <strong className="text-xl">{vm.stats.totalCommitments} neighbors joined</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <SectionHeader label="Ways to help" title="What can we lift today?" />
        <div className="mt-8 category-ribbon">
          {vm.categories.map((category) => {
            const Icon = categoryIcons[category] ?? Wrench
            return (
              <div key={category} className="category-tile">
                <Icon size={22} />
                <span>{category}</span>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-[var(--bb-surface)]">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <SectionHeader
            label="Open requests"
            title="A little help goes far."
            action={<ButtonLink to="/requests" variant="ghost">View all</ButtonLink>}
          />
          <div className="mt-8 divide-y divide-[var(--bb-border)]">
            {vm.featuredRequests.map((request) => (
              <RequestCard key={request.id} request={request} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-8 rounded-[2rem] bg-[var(--bb-navy)] px-6 py-10 text-white sm:grid-cols-3 sm:px-10">
          {[
            ["01", "Post", "Tell the community what support is needed."],
            ["02", "Join", "Choose a request and offer what you can."],
            ["03", "Lift", "Every commitment strengthens the whole weave."],
          ].map(([num, title, desc]) => (
            <div key={num} className="border-white/15 sm:border-l sm:pl-7 first:border-0 first:pl-0">
              <span className="text-sm font-black text-[var(--bb-yellow)]">{num}</span>
              <h3 className="mt-3 text-xl font-black">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/65">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  )
}
