import React, { useState } from 'react'
import api from '../api'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault();
    try{
      const { data } = await api.post('/auth/register', { name, email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      navigate('/notes');
    }catch(err){
      setError(err?.response?.data?.message || 'Register failed');
    }
  }

return (
    <div className='max-w-md mx-auto'>
      <h2 className='text-2xl font-bold mb-4'>Register</h2>
      <form onSubmit={submit} className='space-y-4'>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder='Name' className='w-full p-3 rounded-lg bg-gray-800' />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder='Email' className='w-full p-3 rounded-lg bg-gray-800' />
        <input value={password} onChange={e=>setPassword(e.target.value)} type='password' placeholder='Password' className='w-full p-3 rounded-lg bg-gray-800' />
        <button className='btn-primary w-full text-black'>Register</button>
        {error && <div className='text-red-400'>{error}</div>}
      </form>
    </div>
  )
}
