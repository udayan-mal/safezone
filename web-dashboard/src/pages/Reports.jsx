import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function Reports(){
  const [reports, setReports] = useState([])
  const [error, setError] = useState('')
  useEffect(()=>{ load() }, [])
  async function load(){
    try{
      setError('')
      const res = await axios.get('/api/reports')
      const payload = res.data
      if (Array.isArray(payload)) {
        setReports(payload)
      } else if (payload && Array.isArray(payload.reports)) {
        setReports(payload.reports)
      } else if (payload && typeof payload.message === 'string') {
        setReports([])
        setError(payload.message.toLowerCase().includes('not authorized') ? 'Admin login required to view reports.' : payload.message)
      } else {
        setReports([])
        setError('Unexpected reports response format from API.')
      }
    }catch(e){
      setReports([])
      setError('Failed to load reports.')
      console.warn(e)
    }
  }
  async function markResolved(id){ try{ await axios.put(`/api/reports/${id}/status`, { status: 'resolved' }); load() }catch(e){console.warn(e)} }
  return (
    <div>
      <h3>Reports</h3>
      {error ? <div className="card" style={{marginBottom:8, color:'#b00020'}}>{error}</div> : null}
      {reports.map(r=> <div key={r._id} className="card" style={{marginBottom:8}}><strong>{r.type}</strong><div>{r.description}</div><div>{r.status}</div><button onClick={()=>markResolved(r._id)}>Mark Resolved</button></div>)}
    </div>
  )
}
