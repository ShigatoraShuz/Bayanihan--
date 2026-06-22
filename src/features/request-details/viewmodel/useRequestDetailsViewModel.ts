import { useMemo, useState } from "react"
import { useParams } from "react-router-dom"
import { mockCommitments, mockNotifications, mockRequests } from "../../../data/mockData"
import { readStorage, STORAGE_KEYS, writeStorage } from "../../../lib/storage"
import type { Comment, HelpCategory, HelpRequest, VolunteerCommitment } from "../../bayanihan-core/model/bayanihanCore.model"

export function useRequestDetailsViewModel() {
  const { id = "req-bahay-kubo" } = useParams()
  const initial = useMemo(() => readStorage<HelpRequest[]>(STORAGE_KEYS.requests, mockRequests).find((item) => item.id === id) ?? mockRequests[0], [id])
  const [request,setRequest]=useState(initial)
  const [modal,setModal]=useState(false)
  const [success,setSuccess]=useState(false)
  const [comment,setComment]=useState("")
  const [form,setForm]=useState({ contributionType: request.category as HelpCategory, availableDateTime: request.dateNeeded.slice(0,16), notes:"" })
  const setField=(field:string,value:string)=>setForm((current)=>({...current,[field]:value}))
  const submit=()=>{
    const commitment: VolunteerCommitment={id:`commit-${Date.now()}`,requestId:request.id,userId:"user-current",userName:"You",...form,createdAt:new Date().toISOString(),completed:false}
    const updated={...request,currentVolunteers:Math.min(request.targetVolunteers,request.currentVolunteers+1),volunteers:[...request.volunteers,commitment]}
    const requests=readStorage(STORAGE_KEYS.requests,mockRequests).map((item)=>item.id===request.id?updated:item)
    writeStorage(STORAGE_KEYS.requests,requests); writeStorage(STORAGE_KEYS.commitments,[...readStorage(STORAGE_KEYS.commitments,mockCommitments),commitment]); writeStorage(STORAGE_KEYS.notifications,[{id:`note-${Date.now()}`,title:"Commitment confirmed",message:`You joined ${request.title}.`,type:"Volunteer" as const,read:false,createdAt:new Date().toISOString()},...readStorage(STORAGE_KEYS.notifications,mockNotifications)])
    setRequest(updated); setModal(false); setSuccess(true)
  }
  const addComment=()=>{if(!comment.trim())return;const nextComment:Comment={id:`comment-${Date.now()}`,requestId:request.id,userName:"You",message:comment.trim(),createdAt:new Date().toISOString()};const updated={...request,comments:[...request.comments,nextComment]};writeStorage(STORAGE_KEYS.requests,readStorage(STORAGE_KEYS.requests,mockRequests).map((item)=>item.id===request.id?updated:item));setRequest(updated);setComment("")}
  return { addComment, comment, form, modal, request, setComment, setField, setModal, setSuccess, submit, success }
}
