"use client"

import { useState } from "react"
import { X, MapPin, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const responders = [
  { id: 1, name: "Unit 7 (Ambulance)", distance: "0.8km", load: "Light", skills: "Medical" },
  { id: 2, name: "Unit 12 (Fire Truck)", distance: "1.2km", load: "Medium", skills: "Rescue" },
  { id: 3, name: "Unit 5 (Police)", distance: "1.5km", load: "Light", skills: "Security" },
  { id: 4, name: "Unit 9 (Ambulance)", distance: "2.1km", load: "Heavy", skills: "Medical" },
]

export default function DispatchModal({
  incident,
  isOpen,
  onClose,
}: {
  incident: any
  isOpen: boolean
  onClose: () => void
}) {
  const [selectedResponder, setSelectedResponder] = useState<number | null>(null)

  if (!isOpen || !incident) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-2xl max-h-96 overflow-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Algorithmic Resource Dispatch</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <CardContent className="p-6 space-y-6">
          {/* Incident Details */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Incident Details</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-600">ID</p>
                <p className="font-semibold text-gray-900">{incident.id}</p>
              </div>
              <div>
                <p className="text-gray-600">Type</p>
                <p className="font-semibold text-gray-900">{incident.type}</p>
              </div>
              <div>
                <p className="text-gray-600">Location</p>
                <p className="font-semibold text-gray-900">{incident.location}</p>
              </div>
              <div>
                <p className="text-gray-600">Severity</p>
                <p className="font-semibold text-red-600">{incident.severity}</p>
              </div>
            </div>
          </div>

          {/* AI-Recommended Responders */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">
              AI-Recommended Responders (Ranked by Proximity & Skill)
            </h3>
            <div className="space-y-2">
              {responders.map((responder) => (
                <button
                  key={responder.id}
                  onClick={() => setSelectedResponder(responder.id)}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                    selectedResponder === responder.id
                      ? "border-red-600 bg-red-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{responder.name}</p>
                      <div className="flex gap-4 mt-1 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {responder.distance}
                        </span>
                        <span>Load: {responder.load}</span>
                        <span>Skills: {responder.skills}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-semibold text-gray-500">ETA</div>
                      <div className="text-lg font-bold text-gray-900">2-5 min</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button disabled={selectedResponder === null} className="flex-1 bg-red-600 hover:bg-red-700 text-white">
              <Navigation className="w-4 h-4 mr-2" />
              Confirm Dispatch to {responders.find((r) => r.id === selectedResponder)?.name}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
