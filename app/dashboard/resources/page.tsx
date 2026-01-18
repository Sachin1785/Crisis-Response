"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import Header from "@/components/header"
import { Users, Activity, AlertTriangle, MapPin, Filter } from "lucide-react"

const resources = [
  {
    id: "AMB-01",
    name: "Unit 7",
    type: "Ambulance",
    status: "En Route",
    location: "Downtown",
    crew: 2,
    equipment: ["Defibrillator", "Oxygen", "IV Kits"],
    assigned: "INC-001",
  },
  {
    id: "FIR-01",
    name: "Engine 5",
    type: "Fire Truck",
    status: "On Scene",
    location: "Sector 8",
    crew: 6,
    equipment: ["Water Pump", "Ladder", "Rescue Tools"],
    assigned: "INC-003",
  },
  {
    id: "POL-01",
    name: "Unit 12",
    type: "Police",
    status: "En Route",
    location: "Highway 101",
    crew: 2,
    equipment: ["Traffic Control", "First Aid"],
    assigned: "INC-001",
  },
  {
    id: "AMB-02",
    name: "Unit 9",
    type: "Ambulance",
    status: "Available",
    location: "Station 2",
    crew: 2,
    equipment: ["Defibrillator", "Oxygen", "IV Kits"],
    assigned: null,
  },
  {
    id: "VOL-01",
    name: "Red Cross Team A",
    type: "Volunteer",
    status: "On Standby",
    location: "Community Center",
    crew: 8,
    equipment: ["First Aid", "Water", "Blankets"],
    assigned: null,
  },
]

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedResource, setSelectedResource] = useState<any>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En Route":
        return "bg-blue-600 text-white"
      case "On Scene":
        return "bg-green-600 text-white"
      case "Available":
        return "bg-gray-600 text-white"
      case "On Standby":
        return "bg-yellow-600 text-white"
      default:
        return "bg-gray-600 text-white"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Ambulance":
        return "🚑"
      case "Fire Truck":
        return "🚒"
      case "Police":
        return "🚔"
      case "Volunteer":
        return "👥"
      default:
        return "📍"
    }
  }

  const filteredResources = resources.filter(
    (r) =>
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.type.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const activeResources = resources.filter((r) => r.status !== "Available" && r.status !== "On Standby")
  const availableResources = resources.filter((r) => r.status === "Available" || r.status === "On Standby")

  return (
    <>
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Resources & Volunteers</h1>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
          </div>

          {/* Search */}
          <div className="relative">
            <Input
              placeholder="Search units, teams, or types..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <Activity className="w-5 h-5 mx-auto mb-2 text-red-600" />
                <p className="text-sm text-gray-600">Active</p>
                <p className="text-2xl font-bold">{activeResources.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <AlertTriangle className="w-5 h-5 mx-auto mb-2 text-yellow-600" />
                <p className="text-sm text-gray-600">Standby</p>
                <p className="text-2xl font-bold">{availableResources.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Users className="w-5 h-5 mx-auto mb-2 text-blue-600" />
                <p className="text-sm text-gray-600">Total Personnel</p>
                <p className="text-2xl font-bold">{resources.reduce((sum, r) => sum + r.crew, 0)}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <MapPin className="w-5 h-5 mx-auto mb-2 text-green-600" />
                <p className="text-sm text-gray-600">Coverage Areas</p>
                <p className="text-2xl font-bold">8</p>
              </CardContent>
            </Card>
          </div>

          {/* Resources List */}
          <Tabs defaultValue="active" className="w-full">
            <TabsList>
              <TabsTrigger value="active">Active ({activeResources.length})</TabsTrigger>
              <TabsTrigger value="available">Available ({availableResources.length})</TabsTrigger>
              <TabsTrigger value="all">All ({filteredResources.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="space-y-4 mt-6">
              {filteredResources
                .filter((r) => r.status !== "Available" && r.status !== "On Standby")
                .map((resource) => (
                  <Card
                    key={resource.id}
                    className="cursor-pointer hover:border-red-300 transition-colors"
                    onClick={() => setSelectedResource(resource)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-2xl">{getTypeIcon(resource.type)}</span>
                            <div>
                              <h3 className="font-bold text-lg">{resource.name}</h3>
                              <p className="text-xs text-gray-600">{resource.type}</p>
                            </div>
                          </div>
                        </div>
                        <Badge className={getStatusColor(resource.status)}>{resource.status}</Badge>
                      </div>

                      <div className="grid grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {resource.location}
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          {resource.crew} personnel
                        </div>
                        <div>
                          {resource.assigned ? (
                            <Badge variant="secondary">{resource.assigned}</Badge>
                          ) : (
                            <span className="text-gray-500">Unassigned</span>
                          )}
                        </div>
                      </div>

                      {/* Equipment */}
                      <div className="pt-4 border-t border-gray-200">
                        <p className="text-xs font-semibold text-gray-600 mb-2">EQUIPMENT</p>
                        <div className="flex flex-wrap gap-2">
                          {resource.equipment.map((eq, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {eq}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </TabsContent>

            <TabsContent value="available" className="space-y-4 mt-6">
              {filteredResources
                .filter((r) => r.status === "Available" || r.status === "On Standby")
                .map((resource) => (
                  <Card key={resource.id} className="cursor-pointer hover:border-green-300 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-2xl">{getTypeIcon(resource.type)}</span>
                            <div>
                              <h3 className="font-bold text-lg">{resource.name}</h3>
                              <p className="text-xs text-gray-600">{resource.type}</p>
                            </div>
                          </div>
                        </div>
                        <Badge className={getStatusColor(resource.status)}>{resource.status}</Badge>
                      </div>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700">Dispatch to Incident</Button>
                    </CardContent>
                  </Card>
                ))}
            </TabsContent>
          </Tabs>

          {/* Resource Detail */}
          {selectedResource && (
            <Card className="border-2 border-blue-600">
              <CardHeader>
                <CardTitle>{selectedResource.name} - Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Type</p>
                    <p className="font-bold">{selectedResource.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <Badge className={getStatusColor(selectedResource.status)}>{selectedResource.status}</Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="font-bold">{selectedResource.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Personnel</p>
                    <p className="font-bold">{selectedResource.crew}</p>
                  </div>
                </div>
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  {selectedResource.assigned ? "Update Assignment" : "Dispatch Now"}
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </>
  )
}
