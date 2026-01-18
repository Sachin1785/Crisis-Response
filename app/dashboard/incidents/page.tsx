"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Header from "@/components/header"
import { Clock, Users, MapPin, Filter } from "lucide-react"

const incidents = [
  {
    id: "INC-001",
    type: "Medical Emergency",
    severity: "Critical",
    location: "Sector 3",
    timestamp: "14:32",
    status: "En Route",
    responders: ["Unit 7", "Unit 12"],
  },
  {
    id: "INC-002",
    type: "Flash Flood",
    severity: "High",
    location: "Sector 7",
    timestamp: "14:28",
    status: "Monitoring",
    responders: ["Unit 5"],
  },
  {
    id: "INC-003",
    type: "Fire Report",
    severity: "Critical",
    location: "Sector 8",
    timestamp: "13:30",
    status: "On Scene",
    responders: ["Engine 5", "Engine 2", "Unit 9"],
  },
]

export default function IncidentsPage() {
  const [selectedIncident, setSelectedIncident] = useState<any>(null)

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "bg-red-600 text-white"
      case "High":
        return "bg-orange-600 text-white"
      case "Medium":
        return "bg-yellow-600 text-white"
      default:
        return "bg-green-600 text-white"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En Route":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "On Scene":
        return "bg-green-50 text-green-700 border-green-200"
      case "Monitoring":
        return "bg-yellow-50 text-yellow-700 border-yellow-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  return (
    <>
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Active Incidents</h1>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
          </div>

          <Tabs defaultValue="active" className="w-full">
            <TabsList>
              <TabsTrigger value="active">Active ({incidents.length})</TabsTrigger>
              <TabsTrigger value="resolved">Resolved</TabsTrigger>
              <TabsTrigger value="all">All</TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="space-y-4">
              {incidents.map((incident) => (
                <Card
                  key={incident.id}
                  className="cursor-pointer hover:border-red-300 transition-colors"
                  onClick={() => setSelectedIncident(incident)}
                >
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-bold text-lg">{incident.type}</h3>
                          <Badge className={getSeverityColor(incident.severity)}>{incident.severity}</Badge>
                          <Badge variant="outline" className={getStatusColor(incident.status)}>
                            {incident.status}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {incident.location}
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            {incident.timestamp}
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4" />
                            {incident.responders.length} units
                          </div>
                        </div>
                      </div>
                      <Button className="bg-red-600 hover:bg-red-700">Manage</Button>
                    </div>

                    {/* Assigned Resources */}
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-xs font-semibold text-gray-600 mb-2">ASSIGNED UNITS</p>
                      <div className="flex flex-wrap gap-2">
                        {incident.responders.map((responder, idx) => (
                          <Badge key={idx} variant="secondary">
                            {responder}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>

          {/* Incident Detail View */}
          {selectedIncident && (
            <Card className="border-2 border-red-600">
              <CardHeader>
                <CardTitle>Incident Details - {selectedIncident.id}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">Type</p>
                    <p className="text-lg font-bold">{selectedIncident.type}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600">Severity</p>
                    <p
                      className={`text-lg font-bold ${selectedIncident.severity === "Critical" ? "text-red-600" : ""}`}
                    >
                      {selectedIncident.severity}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600">Location</p>
                    <p className="text-lg font-bold">{selectedIncident.location}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600">Status</p>
                    <Badge className={getStatusColor(selectedIncident.status)}>{selectedIncident.status}</Badge>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600 mb-2">Timeline</p>
                  <div className="space-y-2 text-sm">
                    <p>14:32 - Incident reported</p>
                    <p>14:33 - Units dispatched</p>
                    <p>14:35 - En route to location</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </>
  )
}
