"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, Users, Calendar, DollarSign } from "lucide-react"

const dashboardData = [
  { month: "Jan", members: 120, revenue: 8400 },
  { month: "Feb", members: 150, revenue: 9600 },
  { month: "Mar", members: 180, revenue: 11200 },
  { month: "Apr", members: 220, revenue: 13400 },
  { month: "May", members: 250, revenue: 15200 },
  { month: "Jun", members: 290, revenue: 18500 },
]

const stats = [
  {
    title: "Total Members",
    value: "290",
    change: "+12% from last month",
    icon: Users,
    color: "from-primary to-primary/60",
  },
  {
    title: "Active Classes",
    value: "24",
    change: "+3 new classes",
    icon: Calendar,
    color: "from-accent to-accent/60",
  },
  {
    title: "Monthly Revenue",
    value: "$18,500",
    change: "+22% growth",
    icon: DollarSign,
    color: "from-chart-1 to-chart-1/60",
  },
  {
    title: "Avg Attendance",
    value: "78%",
    change: "+5% this month",
    icon: TrendingUp,
    color: "from-chart-2 to-chart-2/60",
  },
]

export default function DashboardContent() {
  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="border-border">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-2">{stat.change}</p>
                  </div>
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color} opacity-20`}>
                    <Icon className="w-6 h-6 text-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Members Growth Chart */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Member Growth</CardTitle>
            <CardDescription>Members added per month</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dashboardData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: `1px solid var(--color-border)`,
                    borderRadius: "var(--radius)",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="members"
                  stroke="var(--color-primary)"
                  strokeWidth={2}
                  dot={{ fill: "var(--color-primary)", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue Chart */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
            <CardDescription>Revenue trends over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dashboardData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: `1px solid var(--color-border)`,
                    borderRadius: "var(--radius)",
                  }}
                />
                <Legend />
                <Bar dataKey="revenue" fill="var(--color-accent)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest updates from your gym</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { action: "New member registered", time: "2 hours ago", type: "member" },
              { action: "Class cancelled: Yoga Evening", time: "4 hours ago", type: "class" },
              { action: "Payment received: $250", time: "6 hours ago", type: "payment" },
              { action: "New trainer added: John Smith", time: "1 day ago", type: "trainer" },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between pb-4 border-b border-border last:border-0 last:pb-0"
              >
                <p className="text-foreground">{activity.action}</p>
                <p className="text-sm text-muted-foreground">{activity.time}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
