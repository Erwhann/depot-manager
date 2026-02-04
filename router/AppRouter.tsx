import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from '../pages/Login'
import Upload from '../pages/Upload'
import AdminDashboard from '../pages/AdminDashboard'
import Stats from '../pages/Stats'
import ProtectedRoute from './ProtectedRoute'
import AdminRoute from './AdminRoute'
export default function AppRouter(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navigate to='/upload' replace/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/upload' element={<ProtectedRoute><Upload/></ProtectedRoute>}/>
        <Route path='/admin' element={<AdminRoute><AdminDashboard/></AdminRoute>}/>
        <Route path='/stats' element={<AdminRoute><Stats/></AdminRoute>}/>
      </Routes>
    </BrowserRouter>
  )
}
