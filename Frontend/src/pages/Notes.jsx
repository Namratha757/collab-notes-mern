import React, { useEffect, useState } from 'react'
import api from '../api'
import NoteCard from '../components/NoteCard'

export default function Notes(){
  const [owned, setOwned] = useState([])
  const [shared, setShared] = useState([])
  const [title, setTitle] = useState('')

  const load = async () => {
    try{
      const { data } = await api.get('/notes');
      setOwned(data.owned || []);
      setShared(data.shared || []);
    }catch(err){
      console.error(err);
    }
  }
 useEffect(()=>{ load() }, []);

  const create = async () => {
    try{
      const { data } = await api.post('/notes', { title: title || 'Untitled' });
      setOwned(prev => [data, ...prev]);
      setTitle('');
    }catch(err){ console.error(err) }
  }

  const del = async (id) => {
    try{
      await api.delete(`/notes/${id}`);
      setOwned(prev => prev.filter(n=>n._id !== id));
      setShared(prev => prev.filter(n=>n._id !== id));
    }catch(err){ console.error(err) }
  }

  return (
    <div>
      <div className='mb-6 flex gap-3'>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder='New note title' className='p-3 rounded-lg bg-gray-800 w-80' />
        <button onClick={create} className='btn-primary text-black'>Create</button>
      </div>
<h3 className='text-xl mb-3'>Your Notes</h3>
      <div className='grid grid-cols-2 gap-4'>
        {owned.map(n=> <NoteCard key={n._id} note={n} onDelete={del} />)}
      </div>

      <h3 className='text-xl mt-8 mb-3'>Shared With You</h3>
      <div className='grid grid-cols-2 gap-4'>
        {shared.map(n=> <NoteCard key={n._id} note={n} onDelete={del} />)}
      </div>
    </div>
  )
}

