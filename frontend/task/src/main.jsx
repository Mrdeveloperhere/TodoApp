import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Navigate, Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import App from './App.jsx'
import Login from './login.jsx'
import Todo from './todo.jsx'
import Signup from './Signup.jsx'

function ProtectedRoute() {
  return localStorage.getItem('token') ? <Todo /> : <Navigate to="/login" replace />
}



const router = createBrowserRouter(
 createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route index element={<Navigate to="/login" replace />} />
    <Route path="login" element={<Login />} />
    <Route path="signup" element={<Signup />} />
    <Route path="todo" element={<ProtectedRoute />} />
  </Route> 
 )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
