import { useMemo, useState } from "react"
import { mockCommitments, mockRequests } from "../../../data/mockData"
import { readStorage, STORAGE_KEYS } from "../../../lib/storage"

export function useCommitmentsViewModel(){const [tab,setTab]=useState<"upcoming"|"completed">("upcoming");const commitments=useMemo(()=>readStorage(STORAGE_KEYS.commitments,mockCommitments),[]);const requests=useMemo(()=>readStorage(STORAGE_KEYS.requests,mockRequests),[]);const items=commitments.filter((item)=>item.completed===(tab==="completed")).map((item)=>({...item,request:requests.find((request)=>request.id===item.requestId)}));return{items,setTab,tab,total:commitments.length,completed:commitments.filter((c)=>c.completed).length}}
