import { useState } from "react"
import { mockAdminReports, mockRequests, mockUsers } from "../../../data/mockData"
import { readStorage, STORAGE_KEYS, writeStorage } from "../../../lib/storage"
import type { ModerationStatus } from "../../bayanihan-core/model/bayanihanCore.model"

export function useAdminDashboardViewModel(){const [reports,setReports]=useState(()=>readStorage(STORAGE_KEYS.reports,mockAdminReports));const update=(id:string,status:ModerationStatus)=>setReports((items)=>{const next=items.map((item)=>item.id===id?{...item,status}:item);writeStorage(STORAGE_KEYS.reports,next);return next});return{reports,requests:mockRequests,users:mockUsers,update}}
