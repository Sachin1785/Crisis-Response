"use client"

import { useState } from "react"
import Header from "@/components/header"
import KPICards from "@/components/kpi-cards"
import IncidentTable from "@/components/incident-table"
import DispatchModal from "@/components/dispatch-modal"
import ResourceAllocationChart from "@/components/resource-allocation-chart"
import ResourceStatusGrid from "@/components/resource-status-grid"
import IncidentDispatchFlow from "@/components/incident-dispatch-flow"
import IncidentDetailsPanel from "@/components/incident-details-panel"

const sampleIncident = {
  id: "INC-001",
  title: "Medical Emergency - Cardiac Arrest",
  type: "Medical Emergency",
  severity: "Critical",
  location: "Downtown Hospital District, Sector 3",
  description: "Multi-story office building, 47th floor. Conscious patient with chest pain and difficulty breathing.",
  timestamp: "14:32:15",
  responders: [
    {
      id: "AMB-01",
      name: "Unit 7",
      type: "Ambulance",
      eta: "3 min",
      distance: "2.1 km",
      status: "En Route",
    },
    {
      id: "POL-01",
      name: "Unit 12",
      type: "Police",
      eta: "4 min",
      distance: "2.8 km",
      status: "En Route",
    },
  ],
  commandOfficer: "Officer Sarah Mitchell",
  contactNumber: "+1 (555) 0123",
}

export default function Dashboard() {
  const [selectedIncident, setSelectedIncident] = useState<any>(null)
  const [isDispatchOpen, setIsDispatchOpen] = useState(false)

  return (
    <>
      <Header />
      <main className="flex-1 overflow-auto bg-gray-50">
        <div className="p-6 space-y-6">
          {/* KPI Cards */}
          <KPICards />

          {/* Main Grid Layout */}
          <div className="grid grid-cols-4 gap-6">
            {/* Left: Dispatch Operations & Resources */}
            <div className="col-span-2 space-y-6">
              <IncidentDispatchFlow />
              <ResourceStatusGrid />
            </div>

            {/* Right: Incident Details */}
            <div className="col-span-2">
              <IncidentDetailsPanel incident={sampleIncident} />
            </div>
          </div>

          {/* Resource Allocation Chart */}
          <ResourceAllocationChart />

          {/* Incident Table */}
          <IncidentTable
            onDispatch={(incident) => {
              setSelectedIncident(incident)
              setIsDispatchOpen(true)
            }}
          />
        </div>
      </main>

      {/* Dispatch Modal */}
      <DispatchModal incident={selectedIncident} isOpen={isDispatchOpen} onClose={() => setIsDispatchOpen(false)} />
    </>
  )
}
