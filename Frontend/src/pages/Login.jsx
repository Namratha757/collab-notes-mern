import React, { useState } from 'react'
import api from '../api'
import { useNavigate } from 'react-router-dom'
export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault();
    try{
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      navigate('/notes');
    }catch(err){
      setError(err?.response?.data?.message || 'Login failed');
    }
  }

  return (
    <div className='max-w-md mx-auto'>
      <h2 className='text-2xl font-bold mb-4'>Login</h2>
      <form onSubmit={submit} className='space-y-4'>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder='Email' className='w-full p-3 rounded-lg bg-gray-800' />
        <input value={password} onChange={e=>setPassword(e.target.value)} type='password' placeholder='Password' className='w-full p-3 rounded-lg bg-gray-800' />
        <button className='btn-primary w-full text-black'>Login</button>
        {error && <div className='text-red-400'>{error}</div>}
      </form>
    </div>
  )
}
