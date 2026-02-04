import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { storage } from './firebase'
export async function uploadFile(path:string, file:File){ const r=ref(storage,path); const snap=await uploadBytes(r,file); const url=await getDownloadURL(snap.ref); return { url, fullPath: snap.ref.fullPath, size: snap.metadata.size, contentType: snap.metadata.contentType } }
