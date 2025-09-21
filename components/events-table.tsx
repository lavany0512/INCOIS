"use client"

import { DropdownMenuItem } from "@/components/ui/dropdown-menu"

import { DropdownMenuContent } from "@/components/ui/dropdown-menu"

import { DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

import { DropdownMenu } from "@/components/ui/dropdown-menu"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Search, Filter, Download, RefreshCw, CheckCircle, XCircle, AlertTriangle, Plus, Trash2 } from "lucide-react"

const mockEvents = [
  {
    id: "EVT-2024-001",
    timestamp: "2024-01-15 14:30:00",
    type: "Tsunami Warning",
    location: "Chennai Coast, Tamil Nadu",
    severity: "High",
    status: "Active",
    reporter: "Rajesh Kumar",
    description: "Huge waves coming towards shore, people running from beach area",
    credibility: 92,
    verified: false,
    userType: "Local Resident",
  },
  {
    id: "EVT-2024-002",
    timestamp: "2024-01-15 13:45:00",
    type: "Storm Surge",
    location: "Mumbai Coast, Maharashtra",
    severity: "Medium",
    status: "Monitoring",
    reporter: "Priya Sharma",
    description: "Water level rising fast near Marine Drive, cars getting flooded",
    credibility: 87,
    verified: true,
    userType: "Tourist",
  },
  {
    id: "EVT-2024-003",
    timestamp: "2024-01-15 12:15:00",
    type: "Rip Current",
    location: "Goa Beaches",
    severity: "Low",
    status: "Resolved",
    reporter: "Amit Desai",
    description: "Strong current pulling swimmers out to sea at Calangute beach",
    credibility: 78,
    verified: true,
    userType: "Lifeguard",
  },
  {
    id: "EVT-2024-004",
    timestamp: "2024-01-15 11:20:00",
    type: "High Waves",
    location: "Kochi Coast, Kerala",
    severity: "Medium",
    status: "Active",
    reporter: "Sunita Nair",
    description: "Massive waves hitting the shore, fishermen boats damaged",
    credibility: 94,
    verified: false,
    userType: "Fisher",
  },
  {
    id: "EVT-2024-005",
    timestamp: "2024-01-15 10:30:00",
    type: "Coastal Flooding",
    location: "Kolkata, West Bengal",
    severity: "High",
    status: "Active",
    reporter: "Debashish Roy",
    description: "Roads flooded near Digha beach, families evacuating homes",
    credibility: 89,
    verified: false,
    userType: "Local Resident",
  },
  {
    id: "EVT-2024-006",
    timestamp: "2024-01-15 09:45:00",
    type: "Marine Debris",
    location: "Visakhapatnam Port, Andhra Pradesh",
    severity: "Low",
    status: "Monitoring",
    reporter: "Venkat Rao",
    description: "Lots of plastic and debris floating near the port after storm",
    credibility: 73,
    verified: true,
    userType: "Port Worker",
  },
  {
    id: "EVT-2024-007",
    timestamp: "2024-01-15 08:30:00",
    type: "Cyclone Warning",
    location: "Paradip Coast, Odisha",
    severity: "High",
    status: "Active",
    reporter: "Meera Patel",
    description: "Very strong winds and rain, trees falling down everywhere",
    credibility: 96,
    verified: false,
    userType: "Local Resident",
  },
  {
    id: "EVT-2024-008",
    timestamp: "2024-01-15 07:15:00",
    type: "Oil Spill",
    location: "Kandla Port, Gujarat",
    severity: "Medium",
    status: "Monitoring",
    reporter: "Kiran Shah",
    description: "Black oil spreading in water near cargo ships, birds affected",
    credibility: 85,
    verified: true,
    userType: "Environmental Activist",
  },
]

export function EventsTable() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [severityFilter, setSeverityFilter] = useState("all")
  const [locationFilter, setLocationFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("all")
  const [sortField, setSortField] = useState("timestamp")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc")
  const [verificationDialog, setVerificationDialog] = useState<string | null>(null)
  const [verificationDescription, setVerificationDescription] = useState("")
  const [verifiedEvents, setVerifiedEvents] = useState<Set<string>>(new Set())
  const [unverifyDialog, setUnverifyDialog] = useState<string | null>(null)
  const [unverifyDescription, setUnverifyDescription] = useState("")
  const [newEvent, setNewEvent] = useState({
    type: "",
    location: "",
    severity: "",
    status: "",
    reporter: "",
    userType: "",
    description: "",
  })
  const [addEventDialog, setAddEventDialog] = useState(false)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [deleteDialog, setDeleteDialog] = useState<string | null>(null)

  useEffect(() => {
    console.log("[v0] Component mounted")
  }, [])

  const handleRefresh = async () => {
    console.log("[v0] Refreshing events data...")
    setIsRefreshing(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setRefreshTrigger((prev) => prev + 1)
    setIsRefreshing(false)

    // Show success feedback
    alert("Events data refreshed successfully!")
  }

  const handleAddEvent = () => {
    if (
      !newEvent.type ||
      !newEvent.location ||
      !newEvent.severity ||
      !newEvent.status ||
      !newEvent.reporter ||
      !newEvent.description
    ) {
      alert("Please fill in all required fields")
      return
    }

    const eventId = `EVT-${new Date().getFullYear()}-${String(mockEvents.length + 1).padStart(3, "0")}`
    const timestamp = new Date().toISOString().replace("T", " ").substring(0, 19)

    const credibility = Math.floor(Math.random() * 26) + 70

    const event = {
      id: eventId,
      timestamp,
      type: newEvent.type,
      location: newEvent.location,
      severity: newEvent.severity,
      status: newEvent.status,
      reporter: newEvent.reporter,
      userType: newEvent.userType || "Manual Entry",
      description: newEvent.description,
      credibility,
      verified: false,
    }

    mockEvents.unshift(event)
    console.log("[v0] Added new event:", event)

    setNewEvent({
      type: "",
      location: "",
      severity: "",
      status: "",
      reporter: "",
      userType: "",
      description: "",
    })

    setAddEventDialog(false)
    setRefreshTrigger((prev) => prev + 1)
    alert(`Event ${eventId} has been successfully added to the system!`)
  }

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const getUniqueLocations = () => {
    const locations = mockEvents.map((event) => event.location.split(",")[1]?.trim() || event.location)
    return [...new Set(locations)].sort()
  }

  const getUniqueTypes = () => {
    return [...new Set(mockEvents.map((event) => event.type))].sort()
  }

  const handleVerification = (eventId: string, verified: boolean) => {
    console.log(`[v0] ${verified ? "Verifying" : "Rejecting"} event ${eventId}`)
    console.log(`[v0] Verification description: ${verificationDescription}`)

    if (verified) {
      setVerifiedEvents((prev) => new Set([...prev, eventId]))
    }

    const eventIndex = mockEvents.findIndex((event) => event.id === eventId)
    if (eventIndex !== -1) {
      mockEvents[eventIndex].verified = verified
    }

    alert(
      `Event ${eventId} has been ${verified ? "verified" : "rejected"} successfully!${verificationDescription ? ` Note: ${verificationDescription}` : ""}`,
    )
    setVerificationDialog(null)
    setVerificationDescription("")

    setSearchTerm((prev) => prev) // Trigger re-render
  }

  const handleUnverification = (eventId: string) => {
    console.log(`[v0] Unverifying event ${eventId}`)
    console.log(`[v0] Unverification reason: ${unverifyDescription}`)

    setVerifiedEvents((prev) => {
      const newSet = new Set(prev)
      newSet.delete(eventId)
      return newSet
    })

    const eventIndex = mockEvents.findIndex((event) => event.id === eventId)
    if (eventIndex !== -1) {
      mockEvents[eventIndex].verified = false
    }

    alert(
      `Event ${eventId} has been unverified successfully!${unverifyDescription ? ` Reason: ${unverifyDescription}` : ""}`,
    )
    setUnverifyDialog(null)
    setUnverifyDescription("")

    setSearchTerm((prev) => prev) // Trigger re-render
  }

  const handleDeleteEvent = (eventId: string) => {
    console.log(`[v0] Deleting event ${eventId}`)

    const eventIndex = mockEvents.findIndex((event) => event.id === eventId)
    if (eventIndex !== -1) {
      mockEvents.splice(eventIndex, 1)

      // Remove from verified events set if it was verified
      setVerifiedEvents((prev) => {
        const newSet = new Set(prev)
        newSet.delete(eventId)
        return newSet
      })

      setRefreshTrigger((prev) => prev + 1)
      alert(`Event ${eventId} has been successfully deleted from the system!`)
    }

    setDeleteDialog(null)
  }

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "high":
        return "bg-destructive text-destructive-foreground"
      case "medium":
        return "bg-orange-500 text-white"
      case "low":
        return "bg-green-500 text-white"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-destructive text-destructive-foreground"
      case "monitoring":
        return "bg-orange-500 text-white"
      case "resolved":
        return "bg-green-500 text-white"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  const getCredibilityColor = (score: number) => {
    if (score >= 90) return "text-green-600 font-semibold"
    if (score >= 75) return "text-orange-600 font-semibold"
    return "text-red-600 font-semibold"
  }

  const filteredEvents = mockEvents
    .filter((event) => {
      const matchesSearch =
        event.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.reporter.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === "all" || event.status.toLowerCase() === statusFilter
      const matchesSeverity = severityFilter === "all" || event.severity.toLowerCase() === severityFilter
      const matchesLocation =
        locationFilter === "all" || event.location.toLowerCase().includes(locationFilter.toLowerCase())
      const matchesType = typeFilter === "all" || event.type === typeFilter

      const matchesDate =
        dateFilter === "all" ||
        (dateFilter === "today" && event.timestamp.includes("2024-01-15")) ||
        (dateFilter === "week" && event.timestamp.includes("2024-01")) ||
        (dateFilter === "month" && event.timestamp.includes("2024-01"))

      return matchesSearch && matchesStatus && matchesSeverity && matchesLocation && matchesType && matchesDate
    })
    .sort((a, b) => {
      const aValue = a[sortField as keyof typeof a]
      const bValue = b[sortField as keyof typeof b]
      const direction = sortDirection === "asc" ? 1 : -1
      return aValue < bValue ? -direction : aValue > bValue ? direction : 0
    })

  const exportToCSV = async () => {
    console.log("[v0] Exporting to CSV...")
    setIsExporting(true)

    try {
      const headers = [
        "Event ID",
        "Timestamp",
        "Type",
        "Location",
        "Severity",
        "Status",
        "Reporter",
        "User Type",
        "Credibility Score",
        "Verified",
        "Description",
      ]
      const csvContent = [
        headers.join(","),
        ...filteredEvents.map((event) =>
          [
            event.id,
            event.timestamp,
            event.type,
            event.location,
            event.severity,
            event.status,
            event.reporter,
            event.userType,
            event.credibility + "%",
            event.verified ? "Yes" : "No",
            `"${event.description.replace(/"/g, '""')}"`,
          ].join(","),
        ),
      ].join("\n")

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
      const link = document.createElement("a")
      const url = URL.createObjectURL(blob)
      link.setAttribute("href", url)
      link.setAttribute("download", `ocean-hazard-events-${new Date().toISOString().split("T")[0]}.csv`)
      link.style.visibility = "hidden"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      alert(`Successfully exported ${filteredEvents.length} events to CSV file!`)
    } catch (error) {
      console.error("[v0] Export error:", error)
      alert("Failed to export CSV file. Please try again.")
    } finally {
      setIsExporting(false)
    }
  }

  const exportToJSON = async () => {
    console.log("[v0] Exporting to JSON...")
    setIsExporting(true)

    try {
      const jsonContent = JSON.stringify(filteredEvents, null, 2)
      const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8;" })
      const link = document.createElement("a")
      const url = URL.createObjectURL(blob)
      link.setAttribute("href", url)
      link.setAttribute("download", `ocean-hazard-events-${new Date().toISOString().split("T")[0]}.json`)
      link.style.visibility = "hidden"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      alert(`Successfully exported ${filteredEvents.length} events to JSON file!`)
    } catch (error) {
      console.error("[v0] Export error:", error)
      alert("Failed to export JSON file. Please try again.")
    } finally {
      setIsExporting(false)
    }
  }

  const printReport = async () => {
    console.log("[v0] Printing report...")
    setIsExporting(true)

    try {
      const printWindow = window.open("", "_blank")
      if (printWindow) {
        const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>INCOIS Ocean Hazard Events Report</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .logo { font-size: 24px; font-weight: bold; color: #1f2937; }
            .subtitle { color: #6b7280; margin-top: 5px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #e5e7eb; padding: 8px; text-align: left; }
            th { background-color: #f1f5f9; font-weight: bold; }
            .severity-high { background-color: #fecaca; }
            .severity-medium { background-color: #fed7aa; }
            .severity-low { background-color: #bbf7d0; }
            .status-active { background-color: #fecaca; }
            .status-monitoring { background-color: #fed7aa; }
            .status-resolved { background-color: #bbf7d0; }
            .footer { margin-top: 30px; text-align: center; color: #6b7280; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">INCOIS Ocean Hazard User Reporting</div>
            <div class="subtitle">Events Report - Generated on ${new Date().toLocaleDateString()}</div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Event ID</th>
                <th>Timestamp</th>
                <th>Type</th>
                <th>Location</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Reporter</th>
                <th>Credibility</th>
                <th>Verified</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              ${filteredEvents
                .map(
                  (event) => `
                <tr>
                  <td>${event.id}</td>
                  <td>${event.timestamp}</td>
                  <td>${event.type}</td>
                  <td>${event.location}</td>
                  <td class="severity-${event.severity.toLowerCase()}">${event.severity}</td>
                  <td class="status-${event.status.toLowerCase()}">${event.status}</td>
                  <td>${event.reporter}</td>
                  <td>${event.credibility}%</td>
                  <td>${event.verified ? "Yes" : "No"}</td>
                  <td>${event.description}</td>
                </tr>
              `,
                )
                .join("")}
            </tbody>
          </table>
          <div class="footer">
            <p>This report contains ${filteredEvents.length} events</p>
            <p>INCOIS - Indian National Centre for Ocean Information Services</p>
          </div>
        </body>
        </html>
      `
        printWindow.document.write(htmlContent)
        printWindow.document.close()
        printWindow.print()
        alert("Print dialog opened successfully!")
      } else {
        alert("Unable to open print window. Please check your browser's popup settings.")
      }
    } catch (error) {
      console.error("[v0] Print error:", error)
      alert("Failed to open print dialog. Please try again.")
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="space-y-4">
        <div className="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:gap-4 sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-2 flex-wrap sm:flex-nowrap">
            <Dialog open={addEventDialog} onOpenChange={setAddEventDialog}>
              <DialogTrigger asChild>
                <Button className="flex-1 sm:flex-none">
                  <Plus className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Add Event</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Add New Event Manually</DialogTitle>
                  <DialogDescription>Create a new ocean hazard event report for the system.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Event Type *</label>
                      <Select
                        value={newEvent.type}
                        onValueChange={(value) => setNewEvent({ ...newEvent, type: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select event type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Tsunami Warning">Tsunami Warning</SelectItem>
                          <SelectItem value="Storm Surge">Storm Surge</SelectItem>
                          <SelectItem value="Rip Current">Rip Current</SelectItem>
                          <SelectItem value="High Waves">High Waves</SelectItem>
                          <SelectItem value="Coastal Flooding">Coastal Flooding</SelectItem>
                          <SelectItem value="Marine Debris">Marine Debris</SelectItem>
                          <SelectItem value="Cyclone Warning">Cyclone Warning</SelectItem>
                          <SelectItem value="Oil Spill">Oil Spill</SelectItem>
                          <SelectItem value="Erosion">Erosion</SelectItem>
                          <SelectItem value="Algal Bloom">Algal Bloom</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Severity *</label>
                      <Select
                        value={newEvent.severity}
                        onValueChange={(value) => setNewEvent({ ...newEvent, severity: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select severity" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="High">High</SelectItem>
                          <SelectItem value="Medium">Medium</SelectItem>
                          <SelectItem value="Low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Location *</label>
                    <Input
                      placeholder="e.g., Chennai Coast, Tamil Nadu"
                      value={newEvent.location}
                      onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Status *</label>
                      <Select
                        value={newEvent.status}
                        onValueChange={(value) => setNewEvent({ ...newEvent, status: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Active">Active</SelectItem>
                          <SelectItem value="Monitoring">Monitoring</SelectItem>
                          <SelectItem value="Resolved">Resolved</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">User Type</label>
                      <Select
                        value={newEvent.userType}
                        onValueChange={(value) => setNewEvent({ ...newEvent, userType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select user type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Local Resident">Local Resident</SelectItem>
                          <SelectItem value="Tourist">Tourist</SelectItem>
                          <SelectItem value="Fisher">Fisher</SelectItem>
                          <SelectItem value="Lifeguard">Lifeguard</SelectItem>
                          <SelectItem value="Port Worker">Port Worker</SelectItem>
                          <SelectItem value="Environmental Activist">Environmental Activist</SelectItem>
                          <SelectItem value="Government Official">Government Official</SelectItem>
                          <SelectItem value="Manual Entry">Manual Entry</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Reporter Name *</label>
                    <Input
                      placeholder="Enter reporter's name"
                      value={newEvent.reporter}
                      onChange={(e) => setNewEvent({ ...newEvent, reporter: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Description *</label>
                    <Textarea
                      placeholder="Describe the ocean hazard event in detail..."
                      value={newEvent.description}
                      onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                      className="min-h-[100px]"
                    />
                  </div>
                </div>
                <DialogFooter className="flex-col sm:flex-row gap-2">
                  <Button variant="outline" onClick={() => setAddEventDialog(false)} className="w-full sm:w-auto">
                    Cancel
                  </Button>
                  <Button onClick={handleAddEvent} className="w-full sm:w-auto">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Event
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Button
              variant="outline"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex-1 sm:flex-none bg-transparent"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">{isRefreshing ? "Refreshing..." : "Refresh"}</span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" disabled={isExporting} className="flex-1 sm:flex-none bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">{isExporting ? "Exporting..." : "Export"}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={exportToCSV} disabled={isExporting}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Export as CSV ({filteredEvents.length} events)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={exportToJSON} disabled={isExporting}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Export as JSON ({filteredEvents.length} events)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={printReport} disabled={isExporting}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Print Report ({filteredEvents.length} events)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 sm:gap-3">
          <Select value={locationFilter} onValueChange={setLocationFilter}>
            <SelectTrigger className="w-full sm:w-[160px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              {getUniqueLocations().map((location) => (
                <SelectItem key={location} value={location}>
                  {location}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full sm:w-[160px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Event Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {getUniqueTypes().map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={dateFilter} onValueChange={setDateFilter}>
            <SelectTrigger className="w-full sm:w-[130px]">
              <Trash2 className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Date" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Dates</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[140px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="monitoring">Monitoring</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>

          <Select value={severityFilter} onValueChange={setSeverityFilter}>
            <SelectTrigger className="w-full sm:w-[140px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severity</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-md border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30">
              <TableHead className="min-w-[120px]">Event ID</TableHead>
              <TableHead className="min-w-[140px]">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort("timestamp")}
                  className="h-auto p-0 font-semibold"
                >
                  Timestamp
                  <Trash2 className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead className="min-w-[120px]">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort("type")}
                  className="h-auto p-0 font-semibold"
                >
                  Type
                  <Trash2 className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead className="min-w-[150px]">Location</TableHead>
              <TableHead className="min-w-[100px]">Severity</TableHead>
              <TableHead className="min-w-[100px]">Status</TableHead>
              <TableHead className="min-w-[120px]">Reporter</TableHead>
              <TableHead className="min-w-[100px]">Credibility</TableHead>
              <TableHead className="min-w-[80px]">Verified</TableHead>
              <TableHead className="min-w-[200px]">Description</TableHead>
              <TableHead className="min-w-[150px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEvents.map((event) => (
              <TableRow key={event.id} className="hover:bg-muted/30">
                <TableCell className="font-mono text-sm">{event.id}</TableCell>
                <TableCell className="text-sm whitespace-nowrap">{event.timestamp}</TableCell>
                <TableCell className="font-medium">{event.type}</TableCell>
                <TableCell className="text-sm">{event.location}</TableCell>
                <TableCell>
                  <Badge className={getSeverityColor(event.severity)}>{event.severity}</Badge>
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(event.status)}>{event.status}</Badge>
                </TableCell>
                <TableCell className="text-sm">
                  <div>
                    <div className="font-medium">{event.reporter}</div>
                    <div className="text-xs text-muted-foreground">{event.userType}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className={getCredibilityColor(event.credibility)}>{event.credibility}%</span>
                </TableCell>
                <TableCell>
                  {event.verified || verifiedEvents.has(event.id) ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-600" />
                  )}
                </TableCell>
                <TableCell className="max-w-[200px] text-sm text-muted-foreground">
                  <div className="truncate" title={event.description}>
                    {event.description}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Dialog
                      open={verificationDialog === event.id}
                      onOpenChange={(open) => {
                        setVerificationDialog(open ? event.id : null)
                        if (!open) setVerificationDescription("")
                      }}
                    >
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={event.verified || verifiedEvents.has(event.id)}
                          className="whitespace-nowrap bg-transparent"
                        >
                          {event.verified || verifiedEvents.has(event.id) ? "Verified" : "Verify"}
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                          <DialogTitle>Manual Verification</DialogTitle>
                          <DialogDescription>
                            Please review this event report and confirm its authenticity.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <strong>Event:</strong> {event.type}
                          </div>
                          <div>
                            <strong>Location:</strong> {event.location}
                          </div>
                          <div>
                            <strong>Reporter:</strong> {event.reporter} ({event.userType})
                          </div>
                          <div>
                            <strong>Description:</strong> {event.description}
                          </div>
                          <div>
                            <strong>Credibility Score:</strong>{" "}
                            <span className={getCredibilityColor(event.credibility)}>{event.credibility}%</span>
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="verification-description" className="text-sm font-medium">
                              Verification Notes (Optional)
                            </label>
                            <Textarea
                              id="verification-description"
                              placeholder="Add any additional notes or observations about this report..."
                              value={verificationDescription}
                              onChange={(e) => setVerificationDescription(e.target.value)}
                              className="min-h-[80px]"
                            />
                          </div>
                        </div>
                        <DialogFooter className="flex-col sm:flex-row gap-2">
                          <Button
                            variant="outline"
                            onClick={() => handleVerification(event.id, false)}
                            className="w-full sm:w-auto"
                          >
                            <XCircle className="h-4 w-4 mr-2" />
                            Reject
                          </Button>
                          <Button onClick={() => handleVerification(event.id, true)} className="w-full sm:w-auto">
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Verify
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>

                    {(event.verified || verifiedEvents.has(event.id)) && (
                      <Dialog
                        open={unverifyDialog === event.id}
                        onOpenChange={(open) => {
                          setUnverifyDialog(open ? event.id : null)
                          if (!open) setUnverifyDescription("")
                        }}
                      >
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            className="whitespace-nowrap bg-transparent text-orange-600 hover:text-orange-700"
                          >
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Unverify
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px]">
                          <DialogHeader>
                            <DialogTitle>Unverify Event Report</DialogTitle>
                            <DialogDescription>
                              Are you sure you want to unverify this event? This action will mark the report as
                              unverified.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <strong>Event:</strong> {event.type}
                            </div>
                            <div>
                              <strong>Location:</strong> {event.location}
                            </div>
                            <div>
                              <strong>Reporter:</strong> {event.reporter} ({event.userType})
                            </div>
                            <div>
                              <strong>Description:</strong> {event.description}
                            </div>
                            <div className="space-y-2">
                              <label htmlFor="unverify-description" className="text-sm font-medium">
                                Reason for Unverification (Optional)
                              </label>
                              <Textarea
                                id="unverify-description"
                                placeholder="Explain why this report is being unverified..."
                                value={unverifyDescription}
                                onChange={(e) => setUnverifyDescription(e.target.value)}
                                className="min-h-[80px]"
                              />
                            </div>
                          </div>
                          <DialogFooter className="flex-col sm:flex-row gap-2">
                            <Button
                              variant="outline"
                              onClick={() => setUnverifyDialog(null)}
                              className="w-full sm:w-auto"
                            >
                              Cancel
                            </Button>
                            <Button
                              variant="destructive"
                              onClick={() => handleUnverification(event.id)}
                              className="w-full sm:w-auto"
                            >
                              <AlertTriangle className="h-4 w-4 mr-2" />
                              Unverify
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    )}

                    <Dialog
                      open={deleteDialog === event.id}
                      onOpenChange={(open) => setDeleteDialog(open ? event.id : null)}
                    >
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          className="whitespace-nowrap bg-transparent text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3 w-3 mr-1" />
                          Delete
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                          <DialogTitle>Delete Event</DialogTitle>
                          <DialogDescription>
                            Are you sure you want to delete this event? This action cannot be undone.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <strong>Event ID:</strong> {event.id}
                          </div>
                          <div>
                            <strong>Type:</strong> {event.type}
                          </div>
                          <div>
                            <strong>Location:</strong> {event.location}
                          </div>
                          <div>
                            <strong>Reporter:</strong> {event.reporter} ({event.userType})
                          </div>
                          <div>
                            <strong>Description:</strong> {event.description}
                          </div>
                        </div>
                        <DialogFooter className="flex-col sm:flex-row gap-2">
                          <Button variant="outline" onClick={() => setDeleteDialog(null)} className="w-full sm:w-auto">
                            Cancel
                          </Button>
                          <Button
                            variant="destructive"
                            onClick={() => handleDeleteEvent(event.id)}
                            className="w-full sm:w-auto"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete Event
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {filteredEvents.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">No events found matching your criteria.</div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="text-sm text-muted-foreground">
          Showing {filteredEvents.length} of {mockEvents.length} events
        </div>
        <div className="text-xs text-muted-foreground/70 font-light max-w-md text-right">
          'Credibility' reflects the score obtained through Artificial Intelligence models and are based upon historical
          data references. These might not reflect the real case at all times.
        </div>
      </div>
    </div>
  )
}
