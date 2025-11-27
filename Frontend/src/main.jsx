import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import App from './App'
import Login from './pages/Login'
import Register from './pages/Register'
import Notes from './pages/Notes'
import NoteEditor from './pages/NoteEditor'
import './index.css'

const root = createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navigate to='/notes' />} />
        <Route path='/' element={<App />}>
          <Route path='login' element={<Login />} />
          <Route path='register' element={<Register />} />
          <Route path='notes' element={<Notes />} />
          <Route path='notes/:id' element={<NoteEditor />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
