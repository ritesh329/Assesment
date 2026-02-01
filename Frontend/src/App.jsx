import { useState } from 'react'
import { Login } from './pages/Login'
import './App.css'
import { SignUp } from './pages/SignUp'
import { Navigate, Route,Routes } from 'react-router-dom'
import { ListData } from './pages/ListData'
function App() {
  
  return (
    <>
        <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
              <Route path="/Task" element={<ListData />} />
           <Route path="*" element={<h1>Page Not Found</h1>} />
        </Routes>
    </>
  )
}

export default App
