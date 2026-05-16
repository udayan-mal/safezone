import React, { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, FeatureGroup, Polygon, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import axios from 'axios'

function DrawTool({ onCreate }){
  useMapEvents({
    click(e){
      // noop
    }
  })
  return null
}

export default function ZoneManager(){
  const [polygons, setPolygons] = useState([])
  const [zones, setZones] = useState([])
  const [error, setError] = useState('')

  useEffect(()=>{ loadZones() }, [])

  async function loadZones(){
    try {
      setError('')
      const res = await axios.get('/api/zones')
      const payload = res.data
      if (Array.isArray(payload)) {
        setZones(payload)
        return
      }
      if (payload && Array.isArray(payload.zones)) {
        setZones(payload.zones)
        return
      }
      setZones([])
      setError('Unexpected zones response format from API.')
    } catch (e) {
      setZones([])
      setError('Failed to load zones. Check backend server and proxy settings.')
      console.warn(e)
    }
  }

  return (
    <div>
      <h3>Zone Manager</h3>
      {error ? <div className="card" style={{ marginBottom: 12, color: '#b00020' }}>{error}</div> : null}
      <div className="card" style={{marginBottom:12}}>
        <MapContainer center={[20,0]} zoom={2} className="map">
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <DrawTool />
          {zones
            .filter(z => z?.location?.type === 'Polygon' && Array.isArray(z?.location?.coordinates?.[0]))
            .map(z => (
              <Polygon key={z._id} positions={z.location.coordinates[0].map(c => [c[1], c[0]])} />
            ))}
        </MapContainer>
      </div>
      <h4>Existing Zones</h4>
      {zones.map(z=> <div key={z._id} className="card" style={{marginBottom:8}}><strong>{z.name}</strong><div>{z.type} • {z.riskLevel}</div></div>)}
    </div>
  )
}
