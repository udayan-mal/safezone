import React, { useEffect, useState } from 'react'
import ZoneManager from './pages/ZoneManager'
import Violations from './pages/Violations'
import Reports from './pages/Reports'

export default function App(){
  const [page, setPage] = useState('zones')
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>SafeZone Admin</h2>
        <button onClick={()=>setPage('zones')}>Zones</button>
        <button onClick={()=>setPage('violations')}>Violations</button>
        <button onClick={()=>setPage('reports')}>Reports</button>
      </aside>
      <main className="main">
        {page==='zones' && <ZoneManager />}
        {page==='violations' && <Violations />}
        {page==='reports' && <Reports />}
      </main>
    </div>
  )
}
