"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts"
import { TrendingUp, TrendingDown, AlertTriangle, RefreshCw, Eye } from "lucide-react"

// Mock analytics data
const eventTypeData = [
  { name: "Tsunami Warning", count: 12, percentage: 25 },
  { name: "Storm Surge", count: 8, percentage: 17 },
  { name: "High Waves", count: 10, percentage: 21 },
  { name: "Coastal Flooding", count: 7, percentage: 15 },
  { name: "Cyclone Warning", count: 6, percentage: 13 },
  { name: "Oil Spill", count: 4, percentage: 8 },
]

const severityData = [
  { name: "High", count: 18, color: "#ef4444" },
  { name: "Medium", count: 22, color: "#f97316" },
  { name: "Low", count: 7, color: "#22c55e" },
]

const locationData = [
  { name: "Tamil Nadu", count: 15 },
  { name: "Maharashtra", count: 12 },
  { name: "Kerala", count: 8 },
  { name: "West Bengal", count: 6 },
  { name: "Andhra Pradesh", count: 4 },
  { name: "Gujarat", count: 2 },
]

const timeSeriesData = [
  { date: "Jan 10", events: 3, verified: 2 },
  { date: "Jan 11", events: 5, verified: 4 },
  { date: "Jan 12", events: 2, verified: 1 },
  { date: "Jan 13", events: 7, verified: 5 },
  { date: "Jan 14", events: 4, verified: 3 },
  { date: "Jan 15", events: 8, verified: 6 },
  { date: "Jan 16", events: 6, verified: 4 },
]

const credibilityData = [
  { range: "90-100%", count: 15, color: "#22c55e" },
  { range: "75-89%", count: 20, color: "#f97316" },
  { range: "60-74%", count: 12, color: "#ef4444" },
]

// Mock events data to filter by credibility score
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
  {
    id: "EVT-2024-009",
    timestamp: "2024-01-15 06:00:00",
    type: "High Waves",
    location: "Mangalore Coast, Karnataka",
    severity: "Medium",
    status: "Monitoring",
    reporter: "Suresh Bhat",
    description: "Large waves damaging fishing nets and boats",
    credibility: 91,
    verified: true,
    userType: "Fisher",
  },
  {
    id: "EVT-2024-010",
    timestamp: "2024-01-15 05:30:00",
    type: "Coastal Erosion",
    location: "Puri Beach, Odisha",
    severity: "Low",
    status: "Monitoring",
    reporter: "Anita Das",
    description: "Beach sand washing away rapidly, structures at risk",
    credibility: 67,
    verified: false,
    userType: "Local Resident",
  },
]

export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState("7d")
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [selectedCredibilityRange, setSelectedCredibilityRange] = useState<string | null>(null)
  const [isCredibilityModalOpen, setIsCredibilityModalOpen] = useState(false)

  const handleRefresh = () => {
    console.log("[v0] Refreshing analytics data...")
    setRefreshTrigger((prev) => prev + 1)
  }

  const getEventsByCredibilityRange = (range: string) => {
    switch (range) {
      case "90-100%":
        return mockEvents.filter((event) => event.credibility >= 90 && event.credibility <= 100)
      case "75-89%":
        return mockEvents.filter((event) => event.credibility >= 75 && event.credibility <= 89)
      case "60-74%":
        return mockEvents.filter((event) => event.credibility >= 60 && event.credibility <= 74)
      default:
        return []
    }
  }

  const handleCredibilityRangeClick = (range: string) => {
    setSelectedCredibilityRange(range)
    setIsCredibilityModalOpen(true)
  }

  const getCredibilityColor = (score: number) => {
    if (score >= 90) return "text-green-600 font-semibold"
    if (score >= 75) return "text-orange-600 font-semibold"
    return "text-red-600 font-semibold"
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "destructive"
      case "monitoring":
        return "default"
      case "resolved":
        return "secondary"
      default:
        return "outline"
    }
  }

  const totalEvents = eventTypeData.reduce((sum, item) => sum + item.count, 0)
  const verifiedEvents = 28
  const pendingEvents = totalEvents - verifiedEvents
  const verificationRate = Math.round((verifiedEvents / totalEvents) * 100)
  const avgCredibility = 84

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Analytics Dashboard</h2>
          <p className="text-muted-foreground">Comprehensive insights into ocean hazard reporting</p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Time Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24 Hours</SelectItem>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
              <SelectItem value="90d">Last 90 Days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleRefresh}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEvents}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1 text-green-500" />
              +12% from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Verified Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{verifiedEvents}</div>
            <p className="text-xs text-muted-foreground">{verificationRate}% verification rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Verification</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{pendingEvents}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingDown className="inline h-3 w-3 mr-1 text-red-500" />
              -5% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              Active Incidents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">7</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1 text-red-500" />
              Requires immediate attention
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Event Types */}
        <Card>
          <CardHeader>
            <CardTitle>Events by Type</CardTitle>
            <CardDescription>Distribution of different ocean hazard types</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={eventTypeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} fontSize={12} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Severity Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Severity Distribution</CardTitle>
            <CardDescription>Breakdown of event severity levels</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={severityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {severityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Geographic Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Events by Location</CardTitle>
            <CardDescription>Geographic distribution across Indian states</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={locationData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} fontSize={12} />
                <Tooltip />
                <Bar dataKey="count" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Credibility Score Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Credibility Score Distribution</CardTitle>
            <CardDescription>AI-generated credibility score ranges - Click to view events</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {credibilityData.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 cursor-pointer transition-colors"
                  onClick={() => handleCredibilityRangeClick(item.range)}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: item.color }} />
                    <span className="text-sm font-medium">{item.range}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{item.count} events</span>
                    <Badge variant="outline">{Math.round((item.count / totalEvents) * 100)}%</Badge>
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              * Credibility scores are AI-generated and may not always reflect reality
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Time Series Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Event Timeline</CardTitle>
          <CardDescription>Daily event reports and verification trends</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="events"
                stackId="1"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.6}
                name="Total Events"
              />
              <Area
                type="monotone"
                dataKey="verified"
                stackId="2"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.8}
                name="Verified Events"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Active Reporters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">Unique users reporting</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Coverage Areas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">Coastal regions monitored</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12m</div>
            <p className="text-xs text-muted-foreground">Avg verification time</p>
          </CardContent>
        </Card>
      </div>

      {/* Credibility Score Events Modal */}
      <Dialog open={isCredibilityModalOpen} onOpenChange={setIsCredibilityModalOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Events with Credibility Score: {selectedCredibilityRange}</DialogTitle>
            <DialogDescription>Showing all events within the selected credibility score range</DialogDescription>
          </DialogHeader>

          {selectedCredibilityRange && (
            <div className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Event ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Credibility</TableHead>
                    <TableHead>Reporter</TableHead>
                    <TableHead>Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {getEventsByCredibilityRange(selectedCredibilityRange).map((event) => (
                    <TableRow key={event.id}>
                      <TableCell className="font-medium">{event.id}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{event.type}</Badge>
                      </TableCell>
                      <TableCell className="max-w-[150px] truncate">{event.location}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            event.severity === "High"
                              ? "destructive"
                              : event.severity === "Medium"
                                ? "default"
                                : "secondary"
                          }
                        >
                          {event.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(event.status)}>{event.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <span className={getCredibilityColor(event.credibility)}>{event.credibility}%</span>
                      </TableCell>
                      <TableCell>{event.reporter}</TableCell>
                      <TableCell className="max-w-[200px] truncate" title={event.description}>
                        {event.description}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {getEventsByCredibilityRange(selectedCredibilityRange).length === 0 && (
                <div className="text-center py-8 text-muted-foreground">No events found in this credibility range</div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
