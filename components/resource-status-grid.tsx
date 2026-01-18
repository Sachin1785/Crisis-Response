"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle, Clock, Navigation2 } from "lucide-react"

interface ResourceStatus {
  id: string
  name: string
  type: string
  status: "available" | "en-route" | "on-scene" | "returning"
  location: string
  assignedIncident: string | null
  personnel: number
  lastUpdate: string
}

const resources: ResourceStatus[] = [
  {
    id: "AMB-01",
    name: "Unit 7",
    type: "Ambulance",
    status: "en-route",
    location: "Downtown",
    assignedIncident: "INC-001",
    personnel: 2,
    lastUpdate: "14:35",
  },
  {
    id: "FIR-01",
    name: "Engine 5",
    type: "Fire Truck",
    status: "on-scene",
    location: "Sector 8",
    assignedIncident: "INC-003",
    personnel: 6,
    lastUpdate: "14:32",
  },
  {
    id: "POL-01",
    name: "Unit 12",
    type: "Police",
    status: "en-route",
    location: "Highway 101",
    assignedIncident: "INC-001",
    personnel: 2,
    lastUpdate: "14:34",
  },
  {
    id: "AMB-02",
    name: "Unit 9",
    type: "Ambulance",
    status: "available",
    location: "Station 2",
    assignedIncident: null,
    personnel: 2,
    lastUpdate: "14:10",
  },
  {
    id: "FIR-02",
    name: "Engine 2",
    type: "Fire Truck",
    status: "en-route",
    location: "Sector 5",
    assignedIncident: "INC-003",
    personnel: 6,
    lastUpdate: "14:33",
  },
  {
    id: "VOL-01",
    name: "Red Cross Team A",
    type: "Volunteers",
    status: "available",
    location: "Community Center",
    assignedIncident: null,
    personnel: 12,
    lastUpdate: "14:00",
  },
]

export default function ResourceStatusGrid() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "available":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "en-route":
        return <Navigation2 className="w-4 h-4 text-blue-600" />
      case "on-scene":
        return <AlertCircle className="w-4 h-4 text-orange-600" />
      case "returning":
        return <Clock className="w-4 h-4 text-purple-600" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-50 text-green-700 border-green-200"
      case "en-route":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "on-scene":
        return "bg-orange-50 text-orange-700 border-orange-200"
      case "returning":
        return "bg-purple-50 text-purple-700 border-purple-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  const activeResources = resources.filter((r) => r.status !== "available")
  const availableCount = resources.filter((r) => r.status === "available").length
  const totalPersonnel = resources.reduce((sum, r) => sum + r.personnel, 0)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Resource Status Overview</CardTitle>
          <div className="flex gap-2">
            <Badge variant="secondary">{activeResources.length} Active</Badge>
            <Badge variant="outline">{availableCount} Available</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="p-3 bg-red-50 rounded-lg border border-red-200">
            <p className="text-xs text-red-600 font-semibold">EN ROUTE</p>
            <p className="text-2xl font-bold text-red-700 mt-1">
              {resources.filter((r) => r.status === "en-route").length}
            </p>
          </div>
          <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
            <p className="text-xs text-orange-600 font-semibold">ON SCENE</p>
            <p className="text-2xl font-bold text-orange-700 mt-1">
              {resources.filter((r) => r.status === "on-scene").length}
            </p>
          </div>
          <div className="p-3 bg-green-50 rounded-lg border border-green-200">
            <p className="text-xs text-green-600 font-semibold">TOTAL PERSONNEL</p>
            <p className="text-2xl font-bold text-green-700 mt-1">{totalPersonnel}</p>
          </div>
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {resources.map((resource) => (
            <div
              key={resource.id}
              className="p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {getStatusIcon(resource.status)}
                    <span className="font-semibold text-sm">{resource.name}</span>
                    <span className="text-xs text-gray-600">({resource.type})</span>
                  </div>
                  <p className="text-xs text-gray-600">{resource.location}</p>
                </div>
                <Badge className={getStatusColor(resource.status)} variant="outline">
                  {resource.status === "en-route"
                    ? "En Route"
                    : resource.status === "on-scene"
                      ? "On Scene"
                      : resource.status === "returning"
                        ? "Returning"
                        : "Available"}
                </Badge>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-600 pt-2 border-t border-gray-100">
                <div className="flex gap-3">
                  <span>{resource.personnel} personnel</span>
                  <span>•</span>
                  <span>Updated {resource.lastUpdate}</span>
                </div>
                {resource.assignedIncident && (
                  <Badge variant="secondary" className="text-xs">
                    {resource.assignedIncident}
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
