import { useCallback, useState } from "react"
import { useNavigate } from "react-router-dom"
import { mockRequests } from "../../../data/mockData"
import { readStorage, STORAGE_KEYS, writeStorage } from "../../../lib/storage"
import { useToast } from "../../../shared-components/ToastProvider/ToastProvider"
import type { HelpRequest } from "../../bayanihan-core/model/bayanihanCore.model"
import type { CreateRequestFormData, CreateRequestStep } from "../model/createRequest.model"
import { INITIAL_FORM_DATA, STEP_LABELS } from "../model/createRequest.model"

interface FieldErrors {
  title?: string
  description?: string
  location?: string
  dateNeeded?: string
  category?: string
  targetVolunteers?: string
}

export interface CreateRequestViewModel {
  back: () => void
  errors: FieldErrors
  form: CreateRequestFormData
  next: () => void
  saveDraft: () => void
  setField: (field: string, value: string | number) => void
  setStep: (s: number) => void
  step: CreateRequestStep
  stepLabels: string[]
  submit: () => void
}

function validateStep(step: CreateRequestStep, form: CreateRequestFormData): FieldErrors {
  const errors: FieldErrors = {}
  if (step === 2) {
    if (!form.title.trim()) errors.title = "Title is required"
    else if (form.title.trim().length < 5) errors.title = "Title must be at least 5 characters"
    if (!form.description.trim()) errors.description = "Description is required"
  }
  if (step === 3) {
    if (!form.location.trim()) errors.location = "Location is required"
    if (!form.dateNeeded) errors.dateNeeded = "Date and time are required"
    if (form.targetVolunteers < 1) errors.targetVolunteers = "At least 1 neighbor needed"
  }
  return errors
}

function hasErrors(errors: FieldErrors): boolean {
  return Object.values(errors).some(Boolean)
}

export function useCreateRequestViewModel(): CreateRequestViewModel {
  const navigate = useNavigate()
  const { addToast } = useToast()
  const [step, setStep] = useState<CreateRequestStep>(1)
  const [form, setForm] = useState<CreateRequestFormData>(() => readStorage(STORAGE_KEYS.draft, INITIAL_FORM_DATA))
  const [errors, setErrors] = useState<FieldErrors>({})

  const setField = useCallback((field: string, value: string | number) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }, [])

  const saveDraft = useCallback(() => {
    writeStorage(STORAGE_KEYS.draft, form)
    addToast({ message: "Draft saved.", type: "success" })
  }, [addToast, form])

  const next = useCallback(() => {
    const fieldErrors = validateStep(step, form)
    if (hasErrors(fieldErrors)) {
      setErrors(fieldErrors)
      return
    }
    setErrors({})
    setStep((v) => Math.min(STEP_LABELS.length, v + 1) as CreateRequestStep)
  }, [step, form])

  const back = useCallback(() => {
    setStep((v) => Math.max(1, v - 1) as CreateRequestStep)
    setErrors({})
  }, [])

  const goToStep = useCallback((s: number) => {
    setStep(s as CreateRequestStep)
    setErrors({})
  }, [])

  const submit = useCallback(() => {
    const allErrors: FieldErrors = {}
    if (!form.title.trim() || form.title.trim().length < 5) allErrors.title = "Title must be at least 5 characters"
    if (!form.description.trim()) allErrors.description = "Description is required"
    if (!form.location.trim()) allErrors.location = "Location is required"
    if (!form.dateNeeded) allErrors.dateNeeded = "Date and time are required"
    if (form.targetVolunteers < 1) allErrors.targetVolunteers = "At least 1 neighbor needed"

    if (hasErrors(allErrors)) {
      setErrors(allErrors)
      setStep(2)
      return
    }

    const request: HelpRequest = {
      ...form,
      id: `req-${Date.now()}`,
      organizerId: "user-maria",
      organizerName: "Maria Santos",
      currentVolunteers: 0,
      status: form.urgency === "Urgent" ? "Urgent" : "Open",
      moderationStatus: "Approved",
      createdAt: new Date().toISOString(),
      updates: [],
      comments: [],
      volunteers: [],
    }

    writeStorage(STORAGE_KEYS.requests, [request, ...readStorage(STORAGE_KEYS.requests, mockRequests)])
    localStorage.removeItem(STORAGE_KEYS.draft)
    addToast({ message: "Request posted successfully.", type: "success" })
    navigate(`/requests/${request.id}`)
  }, [addToast, form, navigate])

  return {
    back,
    errors,
    form,
    next,
    saveDraft,
    setField,
    setStep: goToStep,
    step,
    stepLabels: STEP_LABELS,
    submit,
  }
}
