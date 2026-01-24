"use client"

import { useEffect, useRef } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

interface MapComponentProps {
  incidents: Array<{
    id: number
    title: string
    location: { lat: number; lng: number }
    severity: "critical" | "high" | "medium" | "low"
    status: string
    responders: string[]
  }>
  selectedIncident: Array<any> | null
}

export default function MapComponent({ incidents, selectedIncident }: MapComponentProps) {
  const mapRef = useRef<L.Map | null>(null)
  const markersRef = useRef<Record<number, L.Marker>>({})

  useEffect(() => {
    if (!mapRef.current) {
      mapRef.current = L.map("map", {
        center: [incidents[0]?.location.lat || 28.7041, incidents[0]?.location.lng || 77.1025],
        zoom: 5,
        zoomControl: true,
      })

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(mapRef.current)
    }

    // Update markers
    Object.values(markersRef.current).forEach((marker) => marker.remove())
    markersRef.current = {}

    incidents.forEach((incident) => {
      const isSelected = selectedIncident?.id === incident.id
      const iconSize = isSelected ? [48, 48] : [40, 40]

      // Color based on severity
      let color = "#dc2626" // critical
      if (incident.severity === "high") color = "#ea580c"
      if (incident.severity === "medium") color = "#eab308"
      if (incident.severity === "low") color = "#22c55e"

      const svgIcon = `
        <svg width="${iconSize[0]}" height="${iconSize[1]}" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="18" fill="${color}" opacity="0.3"/>
          <circle cx="20" cy="20" r="12" fill="${color}"/>
          <circle cx="20" cy="20" r="6" fill="white"/>
        </svg>
      `

      const icon = L.divIcon({
        html: svgIcon,
        className: isSelected ? "selected-marker" : "",
        iconSize: iconSize as [number, number],
        iconAnchor: [iconSize[0] / 2, iconSize[1] / 2],
      })

      const marker = L.marker([incident.location.lat, incident.location.lng], {
        icon,
      })
        .bindPopup(`
          <div class="font-semibold">${incident.title}</div>
          <div class="text-sm">Status: ${incident.status}</div>
          <div class="text-sm">Personnel: ${incident.responders.length}</div>
        `)
        .addTo(mapRef.current!)

      markersRef.current[incident.id] = marker

      if (isSelected) {
        mapRef.current?.setView([incident.location.lat, incident.location.lng], 6)
      }
    })

    return () => {
      // Cleanup
    }
  }, [incidents, selectedIncident])

  return <div id="map" className="w-full h-full" />
}
