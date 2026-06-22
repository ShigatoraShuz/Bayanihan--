import { ArrowLeft, CalendarDays, Link, MapPin, Phone, UserRound } from "lucide-react"
import { Link as RouterLink } from "react-router-dom"
import { AppShell } from "../../../shared-components/AppShell/AppShell"
import { BahayKuboProgress } from "../../../shared-components/BahayKuboProgress/BahayKuboProgress"
import { Button } from "../../../shared-components/Button/Button"
import { Modal } from "../../../shared-components/Modal/Modal"
import { HELP_CATEGORIES } from "../../bayanihan-core/model/bayanihanCore.model"
import { useRequestDetailsViewModel } from "../viewmodel/useRequestDetailsViewModel"

export function RequestDetailsView() {
  const vm = useRequestDetailsViewModel()

  if (vm.notFound) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <p className="text-6xl font-black text-[var(--bb-green)]">404</p>
          <h2 className="mt-4 text-2xl font-black">Request not found</h2>
          <p className="mt-2 text-sm text-[var(--bb-muted)]">This request may have been removed or the link is invalid.</p>
          <RouterLink to="/requests" className="mt-6 flex items-center gap-2 rounded-xl bg-[var(--bb-green)] px-5 py-3 text-sm font-bold text-white">
            <ArrowLeft size={17} /> Browse requests
          </RouterLink>
        </div>
      </AppShell>
    )
  }

  const r = vm.request!

  return (
    <AppShell sidebar>
      <div className="max-w-4xl pt-4">
        <RouterLink to="/requests" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--bb-muted)] hover:text-[var(--bb-navy)] transition-colors">
          <ArrowLeft size={16} /> Back to browse
        </RouterLink>

        <div className="mb-5 flex flex-wrap gap-2">
          <span className="rounded-full bg-[var(--bb-navy)] px-3 py-1 text-xs font-bold text-white tracking-wide uppercase">IN PROGRESS</span>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl text-[var(--bb-navy)]">{r.title}</h1>
          <span className="rounded-full bg-[#b33a3a] px-3 py-1 text-xs font-bold text-white tracking-wide uppercase">URGENT</span>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-[var(--bb-muted)] font-medium">
          <span className="flex items-center gap-2">
            <span className="bg-[var(--bb-navy)] text-white rounded-full p-1"><UserRound size={14} /></span>
            Posted by <span className="font-bold text-[var(--bb-navy)]">{r.organizerName}</span>
          </span>
          <span className="flex items-center gap-2"><MapPin size={16} />{r.location}</span>
          <span className="flex items-center gap-2"><CalendarDays size={16} />{new Date(r.dateNeeded).toLocaleString("en-PH", { weekday: "short", month: "long", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })}</span>
        </div>

        <div className="mt-6 mb-8">
          <span className="inline-block rounded-full border border-[var(--bb-border)] px-4 py-1.5 text-xs font-bold text-[var(--bb-navy)] uppercase tracking-wider">{r.category}</span>
        </div>

        <p className="max-w-3xl leading-relaxed text-[var(--bb-muted)] text-lg mb-16">
          {r.description}
        </p>

        <div className="flex flex-col items-center justify-center mb-16 bg-white rounded-[2rem] p-10 border border-[var(--bb-border)] shadow-sm">
          <BahayKuboProgress currentVolunteers={r.currentVolunteers} targetVolunteers={r.targetVolunteers} size="lg" />
          <div className="mt-6 text-center">
            <div className="text-4xl font-black text-[var(--bb-navy)]">
              {r.currentVolunteers} <span className="text-[var(--bb-muted)] text-2xl font-bold">/ {r.targetVolunteers}</span>
            </div>
            <div className="text-sm font-bold text-[var(--bb-muted)] uppercase tracking-widest mt-1">
              VOLUNTEERS
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <Button className="bg-[var(--bb-navy)] hover:bg-opacity-90 text-white px-8 py-4 text-base rounded-xl font-bold" onClick={() => vm.openModal("commit")} disabled={r.currentVolunteers >= r.targetVolunteers}>
            I can help! (Commit)
          </Button>
          <Button className="bg-white border-2 border-[var(--bb-navy)] text-[var(--bb-navy)] hover:bg-[var(--bb-cream)] px-8 py-4 text-base rounded-xl font-bold shadow-none" onClick={() => {}}>
            Save for later
          </Button>
        </div>
      </div>

      <Modal open={vm.activeModal === "commit"} onClose={vm.closeModal} title="Add your bamboo pole">
        <div className="space-y-5">
          <label className="field-label">
            How will you help?
            <select className="field" value={vm.form.contributionType} onChange={(e) => vm.setField("contributionType", e.target.value)}>
              {HELP_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <label className="field-label">
            When are you available?
            <input type="datetime-local" className="field" value={vm.form.availableDateTime} onChange={(e) => vm.setField("availableDateTime", e.target.value)} />
          </label>
          <label className="field-label">
            Note for the organizer
            <textarea className="field min-h-24" placeholder="Tools, timing, or helpful details" value={vm.form.notes} onChange={(e) => vm.setField("notes", e.target.value)} />
          </label>
          <Button className="w-full" onClick={vm.submitCommitment}>Confirm commitment</Button>
        </div>
      </Modal>

      <Modal open={vm.activeModal === "share"} onClose={vm.closeModal} title="Share this request">
        <div className="text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-[var(--bb-green-soft)] text-[var(--bb-green)]"><Link size={24} /></span>
          <p className="mt-5 leading-7 text-[var(--bb-muted)]">Copy the link and share it with your community.</p>
          <Button className="mt-6 w-full" onClick={vm.copyShareLink}>Copy link</Button>
        </div>
      </Modal>

      <Modal open={vm.activeModal === "planning-call"} onClose={vm.closeModal} title="Schedule planning call">
        <div className="text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-[var(--bb-green-soft)] text-[var(--bb-green)]"><Phone size={24} /></span>
          <p className="mt-5 leading-7 text-[var(--bb-muted])">The organizer will be notified of your availability for a planning call.</p>
          <Button className="mt-6 w-full" onClick={vm.schedulePlanningCall}>Schedule call</Button>
        </div>
      </Modal>
    </AppShell>
  )
}
