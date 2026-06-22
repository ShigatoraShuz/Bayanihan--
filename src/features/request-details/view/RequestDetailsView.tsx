import { ArrowLeft, CalendarDays, Link, MapPin, Phone, Share2, UserRound } from "lucide-react"
import { Link as RouterLink } from "react-router-dom"
import { AppShell } from "../../../shared-components/AppShell/AppShell"
import { BahayKuboProgress } from "../../../shared-components/BahayKuboProgress/BahayKuboProgress"
import { Button } from "../../../shared-components/Button/Button"
import { Modal } from "../../../shared-components/Modal/Modal"
import { HELP_CATEGORIES } from "../../bayanihan-core/model/bayanihanCore.model"
import { useRequestDetailsViewModel } from "../viewmodel/useRequestDetailsViewModel"

const urgencyColors: Record<string, string> = {
  Low: "bg-[var(--bb-green)] text-white",
  Medium: "bg-[var(--bb-yellow)] text-[var(--bb-navy)]",
  High: "bg-[var(--bb-brown)] text-white",
  Urgent: "bg-[#b33a3a] text-white",
}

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
      <RouterLink to="/requests" className="mb-6 flex items-center gap-2 text-sm font-bold text-[var(--bb-green)] hover:underline">
        <ArrowLeft size={17} /> Back to board
      </RouterLink>

      <div className="mb-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-[var(--bb-green-soft)] px-3 py-1 text-xs font-bold text-[var(--bb-green)]">{r.category}</span>
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${urgencyColors[r.urgency] ?? ""}`}>{r.urgency}</span>
        <span className="rounded-full bg-[var(--bb-navy)]/10 px-3 py-1 text-xs font-bold text-[var(--bb-navy)]">{r.status}</span>
        <span className="rounded-full bg-[var(--bb-border)]/50 px-3 py-1 text-xs font-mono text-[var(--bb-muted)]">ID: {r.id}</span>
      </div>

      <h1 className="max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">{r.title}</h1>

      <div className="mt-4 flex flex-wrap gap-5 text-sm text-[var(--bb-muted)]">
        <span className="flex items-center gap-2"><MapPin size={16} />{r.location}</span>
        <span className="flex items-center gap-2"><CalendarDays size={16} />{new Date(r.dateNeeded).toLocaleString("en-PH", { month: "long", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })}</span>
      </div>

      <div className="mb-8 mt-6 flex flex-wrap gap-3">
        <Button onClick={() => vm.openModal("commit")} disabled={r.currentVolunteers >= r.targetVolunteers}>
          I can help
        </Button>
        <Button variant="ghost" onClick={() => vm.openModal("share")}>
          <Share2 size={17} /> Share
        </Button>
        <Button variant="ghost" onClick={() => vm.openModal("planning-call")}>
          <Phone size={17} /> Schedule planning call
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-8">
          <BahayKuboProgress currentVolunteers={r.currentVolunteers} targetVolunteers={r.targetVolunteers} size="lg" />

          <section className="rounded-[2rem] bg-[var(--bb-surface)] p-6 sm:p-8">
            <p className="section-label">The request</p>
            <h2 className="section-title">How neighbors can help</h2>
            <p className="mt-5 max-w-2xl leading-7 text-[var(--bb-muted)]">{r.description}</p>
            <div className="mt-8 border-t border-[var(--bb-border)] pt-6">
              <p className="text-sm font-black">Organized by {r.organizerName}</p>
              <p className="mt-1 text-sm text-[var(--bb-muted)]">Verified community organizer</p>
            </div>
          </section>

          <section>
            <div className="mb-5 flex items-end justify-between">
              <div>
                <p className="section-label">The weave</p>
                <h2 className="section-title">Neighbors who joined</h2>
              </div>
              <strong className="text-xl">{r.volunteers.length}</strong>
            </div>
            <div className="rounded-[2rem] bg-[var(--bb-surface)] px-6">
              {r.volunteers.length ? (
                r.volunteers.map((v) => (
                  <div key={v.id} className="flex items-center gap-4 border-b border-[var(--bb-border)] py-5 last:border-0">
                    <span className="grid size-11 place-items-center rounded-full bg-[var(--bb-green-soft)] text-[var(--bb-green)]">
                      <UserRound size={19} />
                    </span>
                    <div>
                      <strong className="text-sm">{v.userName}</strong>
                      <p className="text-xs text-[var(--bb-muted)]">Offering {v.contributionType}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-8 text-sm text-[var(--bb-muted)]">Be the first neighbor to add a bamboo pole.</p>
              )}
            </div>
          </section>

          {r.updates.length ? (
            <section>
              <p className="section-label">Updates</p>
              {r.updates.map((u) => (
                <div className="mt-4 border-l-4 border-[var(--bb-bamboo)] pl-5" key={u.id}>
                  <p>{u.message}</p>
                  <span className="text-xs text-[var(--bb-muted)]">{new Date(u.createdAt).toLocaleDateString()}</span>
                </div>
              ))}
            </section>
          ) : null}

          <section className="rounded-[2rem] bg-[var(--bb-surface)] p-6">
            <p className="section-label">Community notes</p>
            <h2 className="mt-2 text-xl font-black">Comments</h2>
            <div className="mt-5 space-y-4">
              {r.comments.map((c) => (
                <div key={c.id} className="border-l-2 border-[var(--bb-bamboo)] pl-4">
                  <strong className="text-sm">{c.userName}</strong>
                  <p className="mt-1 text-sm text-[var(--bb-muted)]">{c.message}</p>
                </div>
              ))}
            </div>
            <label className="field-label mt-6">
              Add a comment
              <textarea
                className="field min-h-20"
                value={vm.comment}
                onChange={(e) => vm.setComment(e.target.value)}
                placeholder="Share a useful note"
              />
            </label>
            <Button className="mt-3" onClick={vm.addComment} disabled={!vm.comment.trim()}>
              Post comment
            </Button>
          </section>
        </div>

        <aside>
          <div className="sticky top-24 space-y-5">
            <div className="rounded-[2rem] bg-[var(--bb-navy)] p-7 text-white">
              <p className="text-sm text-white/60">Still needed</p>
              <strong className="mt-2 block text-4xl font-black">{Math.max(0, r.targetVolunteers - r.currentVolunteers)}</strong>
              <p className="mt-2 text-sm text-white/65">more neighbors to complete this request.</p>
              <Button
                className="mt-7 w-full bg-[var(--bb-yellow)] text-[var(--bb-navy)] hover:bg-[#e5c459]"
                onClick={() => vm.openModal("commit")}
                disabled={r.currentVolunteers >= r.targetVolunteers}
              >
                I can help
              </Button>
              <p className="mt-4 text-center text-xs text-white/50">Your commitment adds one bamboo pole.</p>
            </div>

            <div className="rounded-2xl bg-[var(--bb-surface)] p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--bb-green)]">Status</p>
              <p className="mt-2 text-lg font-black">{r.status}</p>
              <div className="mt-3 flex items-center gap-2 text-sm text-[var(--bb-muted)]">
                <CalendarDays size={14} />
                Needed by {new Date(r.dateNeeded).toLocaleDateString("en-PH", { month: "short", day: "numeric" })}
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-[var(--bb-border)] pt-4 text-sm">
                <UserRound size={14} />
                <span className="font-bold">{r.organizerName}</span>
              </div>
            </div>
          </div>
        </aside>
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
