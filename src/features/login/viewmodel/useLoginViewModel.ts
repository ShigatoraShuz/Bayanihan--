import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { mockUsers } from "../../../data/mockData"
import { STORAGE_KEYS, writeStorage } from "../../../lib/storage"

export function useLoginViewModel(){const navigate=useNavigate();const [userId,setUserId]=useState(mockUsers[0].id);const submit=()=>{const user=mockUsers.find((item)=>item.id===userId)??mockUsers[0];writeStorage(STORAGE_KEYS.user,user);navigate(user.role==="Admin"?"/admin":"/requests")};return{setUserId,submit,userId,users:mockUsers}}
