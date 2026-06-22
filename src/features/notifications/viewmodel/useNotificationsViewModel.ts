import { useState } from "react"
import { mockNotifications } from "../../../data/mockData"
import { readStorage, STORAGE_KEYS, writeStorage } from "../../../lib/storage"

export function useNotificationsViewModel(){const [filter,setFilter]=useState<"all"|"unread">("all");const [items,setItems]=useState(()=>readStorage(STORAGE_KEYS.notifications,mockNotifications));const save=(next:typeof items)=>{setItems(next);writeStorage(STORAGE_KEYS.notifications,next)};const markRead=(id:string)=>save(items.map((item)=>item.id===id?{...item,read:true}:item));const markAll=()=>save(items.map((item)=>({...item,read:true})));return{filter,items:items.filter((item)=>filter==="all"||!item.read),markAll,markRead,setFilter,unread:items.filter((i)=>!i.read).length}}
