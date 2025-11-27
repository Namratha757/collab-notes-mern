import React, { useEffect, useState, useRef } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api'
import { socket } from '../socket'

export default function NoteEditor(){
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const typingRef = useRef(null);

  useEffect(()=>{
    const load = async () => {
      try{
        const { data } = await api.get(`/notes/${id}`);
        setNote(data);
        setContent(data.content || '');
        setTitle(data.title || '');
      }catch(err){ console.error(err) }
    }
    load();
  }, [id]);
useEffect(()=>{
    socket.emit('join-note', id);
    socket.on('note-updated', ({ noteId, content: newContent }) => {
      if (noteId === id) setContent(newContent);
    });
    return () => {
      socket.emit('leave-note', id);
      socket.off('note-updated');
    }
  }, [id]);

  const saveLocal = async () => {
    try{
      await api.put(`/notes/${id}`, { title, content });
    }catch(err){ console.error(err) }
  }

  const onChange = (e) => {
    setContent(e.target.value);
    // throttle emit
    if (typingRef.current) clearTimeout(typingRef.current);
    typingRef.current = setTimeout(() => {
      socket.emit('edit-note', { noteId: id, content: e.target.value });
    }, 250);
  }
return (
    <div>
      <input value={title} onChange={e=>setTitle(e.target.value)} onBlur={saveLocal} className='text-2xl font-bold w-full mb-4 bg-transparent' />
      <textarea value={content} onChange={onChange} onBlur={saveLocal} className='w-full h-[60vh] p-4 rounded-lg bg-gray-900' />
      <div className='mt-4'>
        <button onClick={saveLocal} className='btn-primary text-black'>Save</button>
      </div>
    </div>
  )
}
