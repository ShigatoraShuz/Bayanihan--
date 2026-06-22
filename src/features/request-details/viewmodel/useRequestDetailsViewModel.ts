import { useCallback, useMemo, useState } from "react"
import { useParams } from "react-router-dom"
import { mockCommitments, mockNotifications, mockRequests } from "../../../data/mockData"
import { readStorage, STORAGE_KEYS, writeStorage } from "../../../lib/storage"
import { useToast } from "../../../shared-components/ToastProvider/ToastProvider"
import type { Comment, HelpCategory, HelpRequest, VolunteerCommitment } from "../../bayanihan-core/model/bayanihanCore.model"
import type { ActiveModal } from "../model/requestDetails.model"

export interface RequestDetailsViewModel {
  activeModal: ActiveModal
  addComment: () => void
  closeModal: () => void
  comment: string
  copyShareLink: () => void
  form: { availableDateTime: string; contributionType: HelpCategory; notes: string }
  notFound: boolean
  openModal: (m: ActiveModal) => void
  request: HelpRequest | null
  schedulePlanningCall: () => void
  setComment: (v: string) => void
  setField: (f: string, v: string) => void
  submitCommitment: () => void
}

export function useRequestDetailsViewModel(): RequestDetailsViewModel {
  const { id = "" } = useParams()
  const { addToast } = useToast()
  const [activeModal, setActiveModal] = useState<ActiveModal>(null)
  const [comment, setComment] = useState("")

  const request = useMemo(() => {
    const all = readStorage<HelpRequest[]>(STORAGE_KEYS.requests, mockRequests)
    return all.find((r) => r.id === id) ?? null
  }, [id])

  const initialForm = useMemo(() => ({
    contributionType: request?.category ?? "Labor" as HelpCategory,
    availableDateTime: request?.dateNeeded.slice(0, 16) ?? "",
    notes: "",
  }), [request])

  const [form, setForm] = useState(initialForm)

  const setField = useCallback((field: string, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
  }, [])

  const openModal = useCallback((m: ActiveModal) => setActiveModal(m), [])
  const closeModal = useCallback(() => setActiveModal(null), [])

  const submitCommitment = useCallback(() => {
    if (!request) return
    const commitment: VolunteerCommitment = {
      id: `commit-${Date.now()}`,
      requestId: request.id,
      userId: "user-current",
      userName: "You",
      ...form,
      createdAt: new Date().toISOString(),
      completed: false,
    }
    const updated = {
      ...request,
      currentVolunteers: Math.min(request.targetVolunteers, request.currentVolunteers + 1),
      volunteers: [...request.volunteers, commitment],
    }
    const requests = readStorage<HelpRequest[]>(STORAGE_KEYS.requests, mockRequests).map((item) =>
      item.id === request.id ? updated : item
    )
    writeStorage(STORAGE_KEYS.requests, requests)
    writeStorage(STORAGE_KEYS.commitments, [
      ...readStorage(STORAGE_KEYS.commitments, mockCommitments),
      commitment,
    ])
    writeStorage(STORAGE_KEYS.notifications, [
      {
        id: `note-${Date.now()}`,
        title: "Commitment confirmed",
        message: `You joined ${request.title}.`,
        type: "Volunteer" as const,
        read: false,
        createdAt: new Date().toISOString(),
      },
      ...readStorage(STORAGE_KEYS.notifications, mockNotifications),
    ])
    addToast({ message: "You added a bamboo pole. Salamat!", type: "success" })
    setActiveModal(null)
  }, [addToast, form, request])

  const copyShareLink = useCallback(() => {
    navigator.clipboard?.writeText(window.location.href)
    addToast({ message: "Link copied.", type: "success" })
    setActiveModal(null)
  }, [addToast])

  const schedulePlanningCall = useCallback(() => {
    addToast({ message: "Planning call scheduled.", type: "success" })
    setActiveModal(null)
  }, [addToast])

  const addComment = useCallback(() => {
    if (!comment.trim() || !request) return
    const next: Comment = {
      id: `comment-${Date.now()}`,
      requestId: request.id,
      userName: "You",
      message: comment.trim(),
      createdAt: new Date().toISOString(),
    }
    const updated = { ...request, comments: [...request.comments, next] }
    writeStorage(STORAGE_KEYS.requests, readStorage<HelpRequest[]>(STORAGE_KEYS.requests, mockRequests).map((item) =>
      item.id === request.id ? updated : item
    ))
    setComment("")
    addToast({ message: "Comment added.", type: "success" })
  }, [addToast, comment, request])

  if (!request) {
    return {
      activeModal: null,
      addComment: () => {},
      closeModal: () => {},
      comment: "",
      copyShareLink: () => {},
      form: { contributionType: "Labor", availableDateTime: "", notes: "" },
      notFound: true,
      openModal: () => {},
      request: null,
      schedulePlanningCall: () => {},
      setComment: () => {},
      setField: () => {},
      submitCommitment: () => {},
    }
  }

  return {
    activeModal,
    addComment,
    closeModal,
    comment,
    copyShareLink,
    form,
    notFound: false,
    openModal,
    request,
    schedulePlanningCall,
    setComment,
    setField,
    submitCommitment,
  }
}
