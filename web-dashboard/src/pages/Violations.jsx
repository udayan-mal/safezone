import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function Violations(){
  const [violations, setViolations] = useState([])
  const [error, setError] = useState('')
  useEffect(()=>{ load() }, [])
  async function load(){
    try{
      setError('')
      const res = await axios.get('/api/violations')
      const payload = res.data
      if (Array.isArray(payload)) {
        setViolations(payload)
      } else if (payload && Array.isArray(payload.violations)) {
        setViolations(payload.violations)
      } else if (payload && typeof payload.message === 'string') {
        setViolations([])
        setError(payload.message.toLowerCase().includes('not authorized') ? 'Admin login required to view violations.' : payload.message)
      } else {
        setViolations([])
        setError('Unexpected violations response format from API.')
      }
    }catch(e){
      setViolations([])
      setError('Failed to load violations.')
      console.warn(e)
    }
  }
  return (
    <div>
      <h3>Violations</h3>
      {error ? <div className="card" style={{marginBottom:8, color:'#b00020'}}>{error}</div> : null}
      {violations.map(v=> <div key={v._id} className="card" style={{marginBottom:8}}><strong>{v.type}</strong><div>{v.message}</div><div>{v.createdAt}</div></div>)}
    </div>
  )
}
