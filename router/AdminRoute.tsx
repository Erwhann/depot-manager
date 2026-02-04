import { Navigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
export default function AdminRoute({children}:{children:JSX.Element}){ const {user,isAdmin,loading}=useAuth(); if(loading) return null; return (user&&isAdmin)? children: <Navigate to='/login' replace/> }
