"use client"

import { useEffect, useRef, useState } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

interface Incident {
  id: string
  lat: number
  lng: number
  type: string
  severity: "critical" | "high" | "medium" | "low"
  title: string
  description: string
}

interface Resource {
  id: string
  lat: number
  lng: number
  type: string
  name: string
  status: string
}

interface LeafletMapProps {
  incidents: Incident[]
  resources: Resource[]
  onIncidentClick?: (incident: Incident) => void
}

export default function LeafletMap({ incidents, resources, onIncidentClick }: LeafletMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map | null>(null)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient || !mapContainer.current) return

    // Initialize map
    if (!map.current) {
      map.current = L.map(mapContainer.current).setView([40.7128, -74.006], 12)

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map.current)
    }

    incidents.forEach((incident) => {
      const severityColor = {
        critical: "#dc2626",
        high: "#ea580c",
        medium: "#eab308",
        low: "#22c55e",
      }

      const customIcon = L.divIcon({
        html: `
          <div style="
            width: 32px;
            height: 32px;
            background-color: ${severityColor[incident.severity]};
            border: 3px solid white;
            border-radius: 50%;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            color: white;
            font-size: 14px;
          ">
            !
          </div>
        `,
        className: "incident-marker",
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      })

      const marker = L.marker([incident.lat, incident.lng], { icon: customIcon }).addTo(map.current!)

      marker.bindPopup(`
        <div style="font-size: 12px; width: 200px;">
          <strong>${incident.title}</strong><br/>
          Type: ${incident.type}<br/>
          Severity: <span style="color: ${severityColor[incident.severity]}; font-weight: bold;">${incident.severity.toUpperCase()}</span><br/>
          ${incident.description}
        </div>
      `)

      if (onIncidentClick) {
        marker.on("click", () => onIncidentClick(incident))
      }
    })

    resources.forEach((resource) => {
      const resourceIcon = L.divIcon({
        html: `
          <div style="
            width: 28px;
            height: 28px;
            background-color: #3b82f6;
            border: 2px solid white;
            border-radius: 50%;
            box-shadow: 0 2px 6px rgba(0,0,0,0.2);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 12px;
            font-weight: bold;
          ">
            ✓
          </div>
        `,
        className: "resource-marker",
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      })

      const marker = L.marker([resource.lat, resource.lng], { icon: resourceIcon }).addTo(map.current!)

      marker.bindPopup(`
        <div style="font-size: 12px;">
          <strong>${resource.name}</strong><br/>
          Type: ${resource.type}<br/>
          Status: <span style="color: #22c55e; font-weight: bold;">${resource.status}</span>
        </div>
      `)
    })
  }, [isClient, incidents, resources, onIncidentClick])

  return (
    <div
      ref={mapContainer}
      style={{
        width: "100%",
        height: "100%",
        borderRadius: "0.5rem",
      }}
    />
  )
}
