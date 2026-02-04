import React, { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged, signOut, User, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { auth } from '../services/firebase'

interface AuthContextValue { user: User|null; loading: boolean; isAdmin: boolean; loginEmail:(e:string,p:string)=>Promise<void>; loginGoogle:()=>Promise<void>; logout:()=>Promise<void> }
const AuthContext = createContext<AuthContextValue>({ user:null, loading:true, isAdmin:false, async loginEmail(){}, async loginGoogle(){}, async logout(){} })
const ADMIN_EMAILS = (import.meta.env.VITE_ADMIN_EMAILS || '').split(',').map(s=>s.trim()).filter(Boolean)
export const AuthProvider: React.FC<{children:React.ReactNode}> = ({children})=>{
  const [user,setUser] = useState<User|null>(null); const [loading,setLoading]=useState(true)
  useEffect(()=> onAuthStateChanged(auth,u=>{ setUser(u); setLoading(false) }),[])
  const loginEmail = async (email:string,pwd:string)=>{ await signInWithEmailAndPassword(auth,email,pwd) }
  const loginGoogle = async ()=>{ await signInWithPopup(auth,new GoogleAuthProvider()) }
  const logout = async ()=>{ await signOut(auth) }
  const isAdmin = !!(user?.email && ADMIN_EMAILS.includes(user.email))
  return <AuthContext.Provider value={{user,loading,isAdmin,loginEmail,loginGoogle,logout}}>{children}</AuthContext.Provider>
}
export const useAuthCtx = ()=> useContext(AuthContext)
