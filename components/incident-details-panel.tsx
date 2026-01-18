"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Users, Phone, Navigation2 } from "lucide-react"

interface ResourceUnit {
  id: string
  name: string
  type: string
  eta: string
  distance: string
  status: string
}

interface IncidentDetailProps {
  incident: {
    id: string
    title: string
    type: string
    severity: string
    location: string
    description: string
    timestamp: string
    responders: ResourceUnit[]
    commandOfficer?: string
    contactNumber?: string
  }
}

export default function IncidentDetailsPanel({ incident }: IncidentDetailProps) {
  if (!incident) return null

  const severityColors = {
    Critical: "bg-red-600",
    High: "bg-orange-600",
    Medium: "bg-yellow-600",
    Low: "bg-green-600",
  }

  return (
    <Card className="border-l-4 border-red-600 h-fit sticky top-24">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-xl mb-1">{incident.title}</CardTitle>
            <p className="text-xs text-gray-600">{incident.id}</p>
          </div>
          <Badge className={`${severityColors[incident.severity as keyof typeof severityColors]} text-white`}>
            {incident.severity}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Quick Info Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-2 bg-gray-50 rounded">
            <p className="text-xs text-gray-600 font-semibold">Type</p>
            <p className="font-semibold text-sm mt-1">{incident.type}</p>
          </div>
          <div className="p-2 bg-gray-50 rounded">
            <p className="text-xs text-gray-600 font-semibold">Reported</p>
            <p className="font-semibold text-sm mt-1">{incident.timestamp}</p>
          </div>
        </div>

        {/* Location */}
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-semibold text-blue-600">LOCATION</span>
          </div>
          <p className="font-semibold text-gray-900">{incident.location}</p>
        </div>

        {/* Description */}
        <div>
          <p className="text-xs font-semibold text-gray-600 mb-2">DESCRIPTION</p>
          <p className="text-sm text-gray-700">{incident.description}</p>
        </div>

        {/* Contact Info */}
        {incident.commandOfficer && (
          <div className="border-t border-gray-200 pt-3">
            <p className="text-xs font-semibold text-gray-600 mb-2">INCIDENT COMMANDER</p>
            <p className="font-semibold text-sm">{incident.commandOfficer}</p>
            {incident.contactNumber && (
              <div className="flex gap-2 mt-2">
                <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                  <Phone className="w-4 h-4 mr-1" />
                  Call
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Assigned Resources */}
        <div className="border-t border-gray-200 pt-3">
          <p className="text-xs font-semibold text-gray-600 mb-3">ASSIGNED RESOURCES ({incident.responders.length})</p>
          <div className="space-y-2">
            {incident.responders.map((responder) => (
              <div key={responder.id} className="p-2 bg-gray-50 rounded border border-gray-200">
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <p className="font-semibold text-sm">{responder.name}</p>
                    <p className="text-xs text-gray-600">{responder.type}</p>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {responder.status}
                  </Badge>
                </div>
                <div className="flex gap-2 text-xs text-gray-600 mt-1">
                  <span>ETA: {responder.eta}</span>
                  <span>•</span>
                  <span>{responder.distance}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t border-gray-200 space-y-2">
          <Button className="w-full bg-red-600 hover:bg-red-700 gap-2">
            <Navigation2 className="w-4 h-4" />
            Update Dispatch
          </Button>
          <Button variant="outline" className="w-full bg-transparent gap-2">
            <Users className="w-4 h-4" />
            Request More Units
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
