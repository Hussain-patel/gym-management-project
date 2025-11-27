"use client"

import { LayoutDashboard, Users, Calendar, CreditCard, UserCheck, BarChart3 } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavigationProps {
  currentPage: string
  setCurrentPage: (page: string) => void
  sidebarOpen: boolean
}

export default function Navigation({ currentPage, setCurrentPage, sidebarOpen }: NavigationProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "members", label: "Members", icon: Users },
    { id: "classes", label: "Classes", icon: Calendar },
    { id: "trainers", label: "Trainers", icon: UserCheck },
    { id: "billing", label: "Billing", icon: CreditCard },
    { id: "reports", label: "Reports", icon: BarChart3 },
  ]

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-40"
          onClick={() => document.dispatchEvent(new CustomEvent("closeSidebar"))}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:relative w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col transition-transform duration-300 z-50 lg:z-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
              <span className="text-sidebar-primary-foreground font-bold text-lg">💪</span>
            </div>
            <h1 className="text-xl font-bold text-sidebar-foreground">FitFlow</h1>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = currentPage === item.id

            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground font-semibold"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-sidebar-border">
          <p className="text-xs text-sidebar-foreground/60 text-center">FitFlow © 2025</p>
        </div>
      </aside>
    </>
  )
}
