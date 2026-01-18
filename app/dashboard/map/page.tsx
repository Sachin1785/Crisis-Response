"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"
import LeafletMap from "@/components/leaflet-map"
import { AlertTriangle, Users, Eye, EyeOff } from "lucide-react"

const incidents = [
  {
    id: "INC-001",
    lat: 40.758,
    lng: -73.9855,
    type: "Medical Emergency",
    severity: "critical",
    title: "Medical Emergency - Cardiac Arrest",
    description: "Multiple units en route. ETA 3 minutes.",
  },
  {
    id: "INC-002",
    lat: 40.748,
    lng: -73.968,
    type: "Structure Fire",
    severity: "critical",
    title: "Structure Fire - Commercial Building",
    description: "Large fire, evacuations in progress.",
  },
  {
    id: "INC-003",
    lat: 40.712,
    lng: -73.94,
    type: "Traffic Accident",
    severity: "high",
    title: "Multi-Vehicle Collision",
    description: "Highway 101, 4 vehicles involved.",
  },
  {
    id: "INC-004",
    lat: 40.7614,
    lng: -73.9776,
    type: "Flooding",
    severity: "high",
    title: "Flash Flood Warning",
    description: "Streets flooded, 50+ residents affected.",
  },
  {
    id: "INC-005",
    lat: 40.735,
    lng: -73.9903,
    type: "Medical Emergency",
    severity: "medium",
    title: "Elderly Fall",
    description: "Response team dispatched.",
  },
]

const resources = [
  {
    id: "AMB-01",
    lat: 40.755,
    lng: -73.9855,
    type: "Ambulance",
    name: "Unit 7",
    status: "En Route",
  },
  {
    id: "FIR-01",
    lat: 40.751,
    lng: -73.972,
    type: "Fire Truck",
    name: "Engine 5",
    status: "On Scene",
  },
  {
    id: "POL-01",
    lat: 40.714,
    lng: -73.935,
    type: "Police",
    name: "Unit 12",
    status: "En Route",
  },
  {
    id: "AMB-02",
    lat: 40.763,
    lng: -73.975,
    type: "Ambulance",
    name: "Unit 9",
    status: "Available",
  },
  {
    id: "FIR-02",
    lat: 40.74,
    lng: -73.985,
    type: "Fire Truck",
    name: "Engine 2",
    status: "En Route",
  },
]

export default function MapPage() {
  const [showIncidents, setShowIncidents] = useState(true)
  const [showResources, setShowResources] = useState(true)
  const [selectedIncident, setSelectedIncident] = useState<any>(null)

  return (
    <>
      <Header />
      <main className="flex-1 overflow-hidden">
        <div className="h-full flex flex-col gap-4 p-4">
          {/* Controls */}
          <div className="flex gap-3">
            <Button
              variant={showIncidents ? "default" : "outline"}
              onClick={() => setShowIncidents(!showIncidents)}
              className="gap-2"
            >
              <AlertTriangle className="w-4 h-4" />
              Incidents {showIncidents ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </Button>
            <Button
              variant={showResources ? "default" : "outline"}
              onClick={() => setShowResources(!showResources)}
              className="gap-2"
            >
              <Users className="w-4 h-4" />
              Resources {showResources ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </Button>
          </div>

          {/* Map Container */}
          <div className="flex-1 rounded-lg overflow-hidden border border-gray-200 bg-white">
            <LeafletMap
              incidents={showIncidents ? incidents : []}
              resources={showResources ? resources : []}
              onIncidentClick={setSelectedIncident}
            />
          </div>

          {/* Incident Details Sidebar */}
          {selectedIncident && (
            <Card className="border-l-4 border-red-600">
              <CardHeader>
                <CardTitle className="text-lg">{selectedIncident.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600">Type</p>
                  <p className="font-semibold">{selectedIncident.type}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Description</p>
                  <p className="text-sm">{selectedIncident.description}</p>
                </div>
                <Button className="w-full bg-red-600 hover:bg-red-700">Manage Incident</Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </>
  )
}
