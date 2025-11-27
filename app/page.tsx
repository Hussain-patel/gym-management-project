"use client"

import { Menu, LogOut } from "lucide-react"
import { useState } from "react"
import Navigation from "@/components/navigation"
import DashboardContent from "@/components/dashboard-content"
import MembersPage from "@/components/members-page"
import ClassesPage from "@/components/classes-page"
import BillingPage from "@/components/billing-page"
import TrainersPage from "@/components/trainers-page"
import ReportsPage from "@/components/reports-page"

export default function Home() {
  const [currentPage, setCurrentPage] = useState("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-background">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} sidebarOpen={sidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex-1 text-center">
            <h1 className="text-2xl font-bold text-foreground">Gym Management System</h1>
          </div>

          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
            <LogOut className="w-6 h-6 text-foreground" />
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6 max-w-7xl mx-auto w-full">
            {currentPage === "dashboard" && <DashboardContent />}
            {currentPage === "members" && <MembersPage />}
            {currentPage === "classes" && <ClassesPage />}
            {currentPage === "billing" && <BillingPage />}
            {currentPage === "trainers" && <TrainersPage />}
            {currentPage === "reports" && <ReportsPage />}
          </div>
        </main>
      </div>
    </div>
  )
}
