import React from 'react'
import { Link } from 'react-router-dom'

export default function NoteCard({ note, onDelete }){
  return (
    <div className='card'>
      <div className='flex justify-between items-start'>
        <div>
          <h3 className='text-lg font-semibold'>{note.title}</h3>
          <p className='text-sm text-gray-300'>{note.content?.slice(0,120)}{note.content?.length>120? '...':''}</p>
        </div>
        <div className='space-y-2 text-right'>
          <Link to={`/notes/${note._id}`} className='text-sm underline'>Open</Link>
          <button onClick={() => onDelete(note._id)} className='block text-sm text-pink/90'>Delete</button>
        </div>
      </div>
    </div>
  )
}
