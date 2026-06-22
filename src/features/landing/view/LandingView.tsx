import { ArrowRight } from "lucide-react"
import { AppShell } from "../../../shared-components/AppShell/AppShell"
import { BahayKuboProgress } from "../../../shared-components/BahayKuboProgress/BahayKuboProgress"
import { ButtonLink } from "../../../shared-components/Button/Button"
import { RequestCard } from "../../../shared-components/RequestCard/RequestCard"
import { useLandingViewModel } from "../viewmodel/useLandingViewModel"

export function LandingView() {
  const vm = useLandingViewModel()

  return (
    <AppShell>
      {/* Hero Section */}
      <section className="bg-[var(--bb-cream)] border-b border-[var(--bb-border)] overflow-hidden">
        <div className="mx-auto flex flex-col lg:flex-row items-center justify-between max-w-7xl px-5 py-16 lg:px-8 lg:py-24 gap-12">
          
          {/* Left Text */}
          <div className="flex-1 max-w-2xl z-10">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight text-[var(--bb-navy)] mb-6">
              Small acts,<br/>
              <span className="text-[var(--bb-green)] relative inline-block">
                lifted together.
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 10C50 4 150 -2 198 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            
            <p className="text-lg leading-relaxed text-[var(--bb-muted)] mb-10 max-w-lg">
              Join your neighbors in building a stronger community through simple acts of kindness and shared effort.
            </p>

            <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-[var(--bb-border)] shadow-sm max-w-md relative z-20 focus-within:border-[var(--bb-green)] focus-within:ring-2 focus-within:ring-[var(--bb-green)]/20 transition-all">
              <div className="pl-3 text-[var(--bb-muted)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </div>
              <input 
                type="text" 
                placeholder="San Pablo City" 
                className="flex-1 bg-transparent border-none outline-none text-[var(--bb-navy)] font-medium px-2 py-2"
                defaultValue="San Pablo City"
              />
              <ButtonLink to="/requests" className="bg-[var(--bb-green)] hover:bg-[#4a6142] text-white px-6 py-3 rounded-xl font-bold whitespace-nowrap">
                Find requests near me
              </ButtonLink>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="flex-1 w-full max-w-lg relative z-0">
             <div className="relative aspect-square w-full">
               <BahayKuboProgress currentVolunteers={8} targetVolunteers={10} size="lg" />
             </div>
          </div>
        </div>
      </section>

      {/* Urgent Needs Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-black text-[var(--bb-navy)]">Urgent needs in San Pablo City</h2>
              <p className="mt-2 text-[var(--bb-muted)] font-medium">Join 240 neighbors lending a hand today.</p>
            </div>
            <ButtonLink to="/requests" variant="ghost" className="hidden sm:flex text-[var(--bb-green)] font-bold hover:underline bg-transparent">
              View all requests <ArrowRight size={16} className="ml-2" />
            </ButtonLink>
          </div>

          <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar">
            {vm.featuredRequests.map((request) => (
              <div key={request.id} className="w-[320px] shrink-0 snap-start border border-[var(--bb-border)] rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <RequestCard request={request} />
              </div>
            ))}
          </div>
        </div>
      </section>

    </AppShell>
  )
}
