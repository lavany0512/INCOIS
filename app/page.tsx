import { DashboardHeader } from "@/components/dashboard-header"
import { EventsTable } from "@/components/events-table"
import { SocialMediaHighlights } from "@/components/social-media-highlights"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 sm:px-6 py-4 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">INCOIS Dashboard</h1>
          <p className="text-muted-foreground">Ocean hazard monitoring and incident management system</p>
        </div>

        <section id="dashboard" className="scroll-mt-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Incidents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">23</div>
                <p className="text-xs text-muted-foreground">+2 from yesterday</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Reports Today</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">156</div>
                <p className="text-xs text-muted-foreground">+12% from yesterday</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,247</div>
                <p className="text-xs text-muted-foreground">+5% from last week</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">System Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="bg-green-500 text-white">
                    Operational
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">All systems normal</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
          <div className="xl:col-span-2">
            <section id="reports" className="scroll-mt-20">
              <Card>
                <CardHeader>
                  <CardTitle className="text-balance">Ocean Hazard Events</CardTitle>
                  <CardDescription>Recent incidents and reports from monitoring systems</CardDescription>
                </CardHeader>
                <CardContent className="px-2 sm:px-6">
                  <EventsTable />
                </CardContent>
              </Card>
            </section>
          </div>

          <div className="xl:col-span-1">
            <section id="monitoring" className="scroll-mt-20">
              <SocialMediaHighlights />
            </section>
          </div>
        </div>

        <section id="analytics" className="scroll-mt-20 mt-8">
          <AnalyticsDashboard />
        </section>
      </main>
    </div>
  )
}
