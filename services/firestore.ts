import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore'
import { db } from './firebase'
export type Depot = { id?:string; nom:string; role:string; fileUrl:string; storagePath:string; size?:number; type?:string; validated?:boolean; createdAt?:any }
export async function createDepot(d: Omit<Depot,'id'|'createdAt'|'validated'>){ await addDoc(collection(db,'depots'), { ...d, validated:false, createdAt: serverTimestamp() }) }
export function listenDepots(cb:(rows:Depot[])=>void){ const q=query(collection(db,'depots'),orderBy('createdAt','desc')); return onSnapshot(q,s=>{ const rows:Depot[]=[]; s.forEach(docu=>rows.push({id:docu.id, ...(docu.data() as any)})); cb(rows) }) }
export async function validateDepot(id:string,val=true){ await updateDoc(doc(db,'depots',id),{validated:val}) }
export async function removeDepot(id:string){ await deleteDoc(doc(db,'depots',id)) }
