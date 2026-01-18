"use client"

import { Phone, Radio, MessageSquare, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const incidents = [
  {
    id: "INC-001",
    source: "Voice",
    type: "Medical Emergency",
    severity: "Critical",
    location: "Sector 3",
    timestamp: "14:32",
  },
  {
    id: "INC-002",
    source: "SMS",
    type: "Flash Flood",
    severity: "High",
    location: "Sector 7",
    timestamp: "14:28",
  },
  {
    id: "INC-003",
    source: "Web",
    type: "Power Outage",
    severity: "High",
    location: "District 2",
    timestamp: "14:15",
  },
  {
    id: "INC-004",
    source: "Mesh",
    type: "Structural Damage",
    severity: "Critical",
    location: "Sector 5",
    timestamp: "13:52",
  },
  {
    id: "INC-005",
    source: "Voice",
    type: "Medical Emergency",
    severity: "Medium",
    location: "Sector 1",
    timestamp: "13:45",
  },
  {
    id: "INC-006",
    source: "Web",
    type: "Fire Report",
    severity: "Critical",
    location: "Sector 8",
    timestamp: "13:30",
  },
  {
    id: "INC-007",
    source: "SMS",
    type: "Flooding",
    severity: "High",
    location: "Sector 4",
    timestamp: "13:18",
  },
  {
    id: "INC-008",
    source: "Mesh",
    type: "Gas Leak",
    severity: "Critical",
    location: "Sector 9",
    timestamp: "13:05",
  },
  {
    id: "INC-009",
    source: "Voice",
    type: "Accident",
    severity: "High",
    location: "Highway 101",
    timestamp: "12:52",
  },
  {
    id: "INC-010",
    source: "Web",
    type: "Medical Emergency",
    severity: "Medium",
    location: "Sector 2",
    timestamp: "12:30",
  },
]

const sourceIcons: { [key: string]: any } = {
  Voice: Phone,
  SMS: MessageSquare,
  Web: Radio,
  Mesh: Zap,
}

export default function IncidentTable({ onDispatch }: { onDispatch: (incident: any) => void }) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "bg-red-100 text-red-800 border-red-200"
      case "High":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      default:
        return "bg-green-100 text-green-800 border-green-200"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Incident Management</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-4 py-3 text-left font-semibold text-gray-700">ID</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Source</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Type</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Severity</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Location</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Time</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {incidents.map((incident) => {
                const SourceIcon = sourceIcons[incident.source]
                return (
                  <tr key={incident.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono font-semibold text-gray-900">{incident.id}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {SourceIcon && <SourceIcon className="w-4 h-4 text-gray-500" />}
                        <span className="text-gray-700">{incident.source}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-700">{incident.type}</td>
                    <td className="px-4 py-3">
                      <Badge className={getSeverityColor(incident.severity)}>{incident.severity}</Badge>
                    </td>
                    <td className="px-4 py-3 text-gray-700">{incident.location}</td>
                    <td className="px-4 py-3 text-gray-600">{incident.timestamp}</td>
                    <td className="px-4 py-3">
                      <Button
                        size="sm"
                        className="bg-red-600 hover:bg-red-700 text-white"
                        onClick={() => onDispatch(incident)}
                      >
                        Dispatch
                      </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
