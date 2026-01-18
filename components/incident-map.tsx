"use client"

export default function IncidentMap() {
  const incidents = [
    { id: 1, x: 20, y: 30, severity: "critical" },
    { id: 2, x: 60, y: 45, severity: "high" },
    { id: 3, x: 75, y: 25, severity: "high" },
    { id: 4, x: 35, y: 70, severity: "medium" },
  ]

  const resources = [
    { id: 1, x: 25, y: 35 },
    { id: 2, x: 55, y: 50 },
    { id: 3, x: 70, y: 30 },
  ]

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-blue-50 to-blue-100 rounded-lg overflow-hidden">
      {/* Map placeholder grid */}
      <svg className="w-full h-full opacity-20" viewBox="0 0 100 100">
        <defs>
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="gray" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#grid)" />
      </svg>

      {/* Incident pins */}
      {incidents.map((incident) => (
        <div
          key={`incident-${incident.id}`}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
          style={{ left: `${incident.x}%`, top: `${incident.y}%` }}
        >
          <div
            className={`w-4 h-4 rounded-full border-2 border-white shadow-lg ${
              incident.severity === "critical"
                ? "bg-red-600"
                : incident.severity === "high"
                  ? "bg-orange-500"
                  : "bg-yellow-400"
            }`}
          />
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Incident {incident.id}
          </div>
        </div>
      ))}

      {/* Resource pins */}
      {resources.map((resource) => (
        <div
          key={`resource-${resource.id}`}
          className="absolute transform -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${resource.x}%`, top: `${resource.y}%` }}
        >
          <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
          </div>
        </div>
      ))}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-md text-xs space-y-1.5">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-600 rounded-full" />
          <span>Critical Incident</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-500 rounded-full" />
          <span>High Severity</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full" />
          <span>Resource</span>
        </div>
      </div>
    </div>
  )
}
