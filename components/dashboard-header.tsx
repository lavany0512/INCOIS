"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { User, LogIn, Settings, Bell } from "lucide-react"

export function DashboardHeader() {
  const [loginDialog, setLoginDialog] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isLoggedIn, setIsLoggedIn] = useState(true) // Default to logged in for demo
  const [currentUser, setCurrentUser] = useState("Analyst")

  const handleNavigation = (section: string) => {
    console.log(`[v0] Navigating to ${section}`)
    // Scroll to section or handle navigation
    const element = document.getElementById(section)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleLogin = () => {
    console.log(`[v0] Login attempt for user: ${username}`)
    if (username && password) {
      setIsLoggedIn(true)
      setCurrentUser(username)
      setLoginDialog(false)
      setUsername("")
      setPassword("")
      alert(`Welcome, ${username}! You have successfully logged in.`)
    } else {
      alert("Please enter both username and password.")
    }
  }

  const handleLogout = () => {
    console.log("[v0] User logging out")
    setIsLoggedIn(false)
    setCurrentUser("")
    alert("You have been logged out successfully.")
  }

  const handleSettings = () => {
    console.log("[v0] Opening settings")
    alert("Settings panel would open here")
  }

  const handleNotifications = () => {
    console.log("[v0] Opening notifications")
    alert("Notifications panel would open here")
  }

  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3 bg-white rounded-lg px-3 py-2 shadow-md">
              <div className="flex flex-col items-center">
                <div className="flex items-center space-x-2 mb-1">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">IN</span>
                  </div>
                  <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xs">🌊</span>
                  </div>
                  <div className="w-8 h-8 bg-blue-800 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xs">IS</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-blue-800 font-bold text-xs leading-tight">
                    भारतीय राष्ट्रीय महासागर सूचना सेवा केन्द्र
                  </div>
                  <div className="text-blue-600 font-semibold text-xs leading-tight">
                    Indian National Centre for Ocean Information Services
                  </div>
                  <div className="text-gray-600 text-xs leading-tight">
                    (An Autonomous Body under the Ministry of Earth Sciences, Govt. of India)
                  </div>
                </div>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Button
              variant="ghost"
              onClick={() => handleNavigation("dashboard")}
              className="text-white hover:text-blue-200 hover:bg-blue-700 transition-colors"
            >
              Dashboard
            </Button>
            <Button
              variant="ghost"
              onClick={() => handleNavigation("reports")}
              className="text-white hover:text-blue-200 hover:bg-blue-700 transition-colors"
            >
              Reports
            </Button>
            <Button
              variant="ghost"
              onClick={() => handleNavigation("monitoring")}
              className="text-white hover:text-blue-200 hover:bg-blue-700 transition-colors"
            >
              Monitoring
            </Button>
            <Button
              variant="ghost"
              onClick={() => handleNavigation("analytics")}
              className="text-white hover:text-blue-200 hover:bg-blue-700 transition-colors"
            >
              Analytics
            </Button>
          </nav>

          <div className="flex items-center space-x-2 sm:space-x-4">
            {isLoggedIn ? (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleNotifications}
                  className="text-white hover:text-blue-200 hover:bg-blue-700 p-2"
                >
                  <Bell className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSettings}
                  className="text-white hover:text-blue-200 hover:bg-blue-700 p-2"
                >
                  <Settings className="h-4 w-4" />
                </Button>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-blue-100 hidden sm:inline">Welcome, {currentUser}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="text-white hover:text-blue-200 hover:bg-blue-700"
                  >
                    <User className="h-4 w-4 mr-1" />
                    <span className="hidden sm:inline">Logout</span>
                  </Button>
                </div>
              </>
            ) : (
              <Dialog open={loginDialog} onOpenChange={setLoginDialog}>
                <DialogTrigger asChild>
                  <Button variant="ghost" className="text-white hover:text-blue-200 hover:bg-blue-700">
                    <LogIn className="h-4 w-4 mr-2" />
                    Login
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[400px]">
                  <DialogHeader>
                    <DialogTitle>Analyst Login</DialogTitle>
                    <DialogDescription>Please enter your credentials to access the INCOIS dashboard.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="username" className="text-sm font-medium">
                        Username
                      </label>
                      <Input
                        id="username"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="password" className="text-sm font-medium">
                        Password
                      </label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleLogin()}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleLogin} className="w-full">
                      <LogIn className="h-4 w-4 mr-2" />
                      Login
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
