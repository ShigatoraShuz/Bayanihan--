import { ArrowLeft, ArrowRight } from "lucide-react"
import { AppShell } from "../../../shared-components/AppShell/AppShell"
import { BahayKuboProgress } from "../../../shared-components/BahayKuboProgress/BahayKuboProgress"
import { Button } from "../../../shared-components/Button/Button"
import { Stepper } from "../../../shared-components/Stepper/Stepper"
import { HELP_CATEGORIES, URGENCY_LEVELS } from "../../bayanihan-core/model/bayanihanCore.model"
import { useCreateRequestViewModel } from "../viewmodel/useCreateRequestViewModel"

export function CreateRequestView() {
  const vm = useCreateRequestViewModel()

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="mb-10">
          <p className="section-label">Create a request</p>
          <h1 className="section-title text-4xl sm:text-5xl">Let the community know.</h1>
        </div>

        <div className="grid gap-12 lg:grid-cols-[250px_1fr_320px] items-start">
          
          <aside className="hidden lg:block pt-6">
            <Stepper
              steps={vm.stepLabels}
              activeStep={vm.step}
              onStepClick={vm.setStep}
              direction="vertical"
            />
          </aside>

          <div className="lg:hidden mb-8">
            <Stepper
              steps={vm.stepLabels}
              activeStep={vm.step}
              onStepClick={vm.setStep}
              direction="horizontal"
            />
          </div>

          <section className="rounded-[2rem] bg-white border border-[var(--bb-border)] shadow-sm p-8 sm:p-10">
            {vm.step === 1 ? (
              <div>
                <h2 className="form-title">What kind of help do you need?</h2>
                <div className="mt-7 grid grid-cols-2 gap-3">
                  {HELP_CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => vm.setField("category", c)}
                      className={`choice-card ${vm.form.category === c ? "choice-card-active" : ""}`}
                    >
                      <span className="weave-mark" />
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {vm.step === 2 ? (
              <div className="space-y-5">
                <h2 className="form-title">Tell the story simply.</h2>

                <label className="field-label">
                  Request title
                  <input
                    className={`field ${vm.errors.title ? "border-[#b33a3a]" : ""}`}
                    value={vm.form.title}
                    onChange={(e) => vm.setField("title", e.target.value)}
                    placeholder="e.g. Help repair a bamboo fence"
                  />
                </label>
                {vm.errors.title ? (
                  <p className="mt-1 text-xs font-semibold text-[#b33a3a]">{vm.errors.title}</p>
                ) : null}

                <label className="field-label">
                  What is needed?
                  <textarea
                    className={`field min-h-36 ${vm.errors.description ? "border-[#b33a3a]" : ""}`}
                    value={vm.form.description}
                    onChange={(e) => vm.setField("description", e.target.value)}
                    placeholder="A few clear details help neighbors decide."
                  />
                </label>
                {vm.errors.description ? (
                  <p className="mt-1 text-xs font-semibold text-[#b33a3a]">{vm.errors.description}</p>
                ) : null}
              </div>
            ) : null}

            {vm.step === 3 ? (
              <div className="space-y-5">
                <h2 className="form-title">When and where?</h2>

                <label className="field-label">
                  Barangay or location
                  <input
                    className={`field ${vm.errors.location ? "border-[#b33a3a]" : ""}`}
                    value={vm.form.location}
                    onChange={(e) => vm.setField("location", e.target.value)}
                  />
                </label>
                {vm.errors.location ? (
                  <p className="mt-1 text-xs font-semibold text-[#b33a3a]">{vm.errors.location}</p>
                ) : null}

                <label className="field-label">
                  Date and time
                  <input
                    type="datetime-local"
                    className={`field ${vm.errors.dateNeeded ? "border-[#b33a3a]" : ""}`}
                    value={vm.form.dateNeeded}
                    onChange={(e) => vm.setField("dateNeeded", e.target.value)}
                  />
                </label>
                {vm.errors.dateNeeded ? (
                  <p className="mt-1 text-xs font-semibold text-[#b33a3a]">{vm.errors.dateNeeded}</p>
                ) : null}

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="field-label">
                    Urgency
                    <select
                      className="field"
                      value={vm.form.urgency}
                      onChange={(e) => vm.setField("urgency", e.target.value)}
                    >
                      {URGENCY_LEVELS.map((u) => (
                        <option key={u} value={u}>{u}</option>
                      ))}
                    </select>
                  </label>

                  <label className="field-label">
                    Neighbors needed
                    <input
                      type="number"
                      min="1"
                      max="20"
                      className={`field ${vm.errors.targetVolunteers ? "border-[#b33a3a]" : ""}`}
                      value={vm.form.targetVolunteers}
                      onChange={(e) => vm.setField("targetVolunteers", Number(e.target.value))}
                    />
                  </label>
                </div>
                {vm.errors.targetVolunteers ? (
                  <p className="mt-1 text-xs font-semibold text-[#b33a3a]">{vm.errors.targetVolunteers}</p>
                ) : null}
              </div>
            ) : null}

            {vm.step === 4 ? (
              <div>
                <h2 className="form-title">Ready to ask your neighbors?</h2>
                <dl className="mt-7 divide-y divide-[var(--bb-border)]">
                  {[
                    ["Need", vm.form.category],
                    ["Title", vm.form.title || "Not added"],
                    ["Description", vm.form.description || "Not added"],
                    ["Location", vm.form.location || "Not added"],
                    ["Date needed", vm.form.dateNeeded ? new Date(vm.form.dateNeeded).toLocaleDateString("en-PH", { dateStyle: "long" }) : "Not added"],
                    ["Urgency", vm.form.urgency],
                    ["Neighbors needed", String(vm.form.targetVolunteers)],
                  ].map(([label, value]) => (
                    <div className="grid grid-cols-[120px_1fr] gap-3 py-4" key={label}>
                      <dt className="text-sm font-semibold text-[var(--bb-muted)]">{label}</dt>
                      <dd className="font-bold">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            <div className="mt-9 flex flex-wrap justify-between gap-3">
              <div>
                {vm.step > 1 ? (
                  <Button variant="ghost" onClick={vm.back}>
                    <ArrowLeft size={17} /> Back
                  </Button>
                ) : null}
              </div>
              <div className="flex gap-3">
                <Button variant="ghost" onClick={vm.saveDraft}>
                  Save draft
                </Button>
                {vm.step < 4 ? (
                  <Button onClick={vm.next}>
                    Continue <ArrowRight size={17} />
                  </Button>
                ) : (
                  <Button onClick={vm.submit}>
                    Post request
                  </Button>
                )}
              </div>
            </div>
          </section>

          <aside>
            <div className="sticky top-24">
              <p className="mb-3 text-sm font-black text-[var(--bb-green)]">Live request preview</p>
              <BahayKuboProgress currentVolunteers={0} targetVolunteers={vm.form.targetVolunteers} />
              <div className="mt-4 rounded-2xl bg-[var(--bb-navy)] p-5 text-white">
                <span className="text-xs text-[var(--bb-yellow)]">
                  {vm.form.category} &middot; {vm.form.urgency}
                </span>
                <h3 className="mt-2 text-xl font-black">{vm.form.title || "Your request title"}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">
                  {vm.form.location || "Barangay location"}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </AppShell>
  )
}
