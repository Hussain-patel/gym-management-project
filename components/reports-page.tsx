"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts"
import { Download, TrendingUp, Users, DollarSign, Calendar } from "lucide-react"

const membershipData = [
  { month: "Jan", basic: 45, standard: 60, premium: 35 },
  { month: "Feb", basic: 52, standard: 72, premium: 42 },
  { month: "Mar", basic: 58, standard: 85, premium: 55 },
  { month: "Apr", basic: 65, standard: 95, premium: 72 },
  { month: "May", basic: 72, standard: 108, premium: 85 },
  { month: "Jun", basic: 80, standard: 120, premium: 95 },
]

const revenueData = [
  { month: "Jan", revenue: 4200, expenses: 2100 },
  { month: "Feb", revenue: 5100, expenses: 2200 },
  { month: "Mar", revenue: 6400, expenses: 2400 },
  { month: "Apr", revenue: 8100, expenses: 2600 },
  { month: "May", revenue: 9200, expenses: 2800 },
  { month: "Jun", revenue: 11200, expenses: 3000 },
]

const attendanceData = [
  { day: "Mon", attendance: 180 },
  { day: "Tue", attendance: 195 },
  { day: "Wed", attendance: 210 },
  { day: "Thu", attendance: 225 },
  { day: "Fri", attendance: 240 },
  { day: "Sat", attendance: 180 },
  { day: "Sun", attendance: 120 },
]

const classPopularityData = [
  { name: "Yoga", value: 240, fill: "var(--color-primary)" },
  { name: "HIIT", value: 290, fill: "var(--color-accent)" },
  { name: "Pilates", value: 200, fill: "var(--color-chart-2)" },
  { name: "Spinning", value: 280, fill: "var(--color-chart-1)" },
  { name: "CrossFit", value: 190, fill: "var(--color-chart-3)" },
]

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState("month")

  const summaryStats = [
    {
      title: "Total Members",
      value: "290",
      change: "+12%",
      icon: Users,
      color: "text-primary",
    },
    {
      title: "Monthly Revenue",
      value: "$11,200",
      change: "+22%",
      icon: DollarSign,
      color: "text-chart-1",
    },
    {
      title: "Avg Daily Attendance",
      value: "195",
      change: "+8%",
      icon: TrendingUp,
      color: "text-accent",
    },
    {
      title: "Active Classes",
      value: "24",
      change: "+3",
      icon: Calendar,
      color: "text-chart-2",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">Reports & Analytics</h2>
        <div className="flex gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-input rounded-lg bg-background text-foreground text-sm"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="border-border">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-chart-1 mt-2">↑ {stat.change}</p>
                  </div>
                  <div className={`p-3 rounded-lg bg-muted ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Revenue & Expenses */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Revenue & Expenses</CardTitle>
          <CardDescription>Monthly financial overview</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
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
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="var(--color-primary)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorRevenue)"
              />
              <Bar dataKey="expenses" fill="var(--color-destructive)" radius={[8, 8, 0, 0]} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Membership Growth & Class Popularity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Membership Growth */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Membership Growth by Type</CardTitle>
            <CardDescription>Member acquisition trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={membershipData}>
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
                  dataKey="basic"
                  stroke="var(--color-chart-2)"
                  strokeWidth={2}
                  dot={{ fill: "var(--color-chart-2)", r: 4 }}
                  name="Basic"
                />
                <Line
                  type="monotone"
                  dataKey="standard"
                  stroke="var(--color-primary)"
                  strokeWidth={2}
                  dot={{ fill: "var(--color-primary)", r: 4 }}
                  name="Standard"
                />
                <Line
                  type="monotone"
                  dataKey="premium"
                  stroke="var(--color-accent)"
                  strokeWidth={2}
                  dot={{ fill: "var(--color-accent)", r: 4 }}
                  name="Premium"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Class Popularity */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Class Popularity</CardTitle>
            <CardDescription>Enrollment by class type</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={classPopularityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {classPopularityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: `1px solid var(--color-border)`,
                    borderRadius: "var(--radius)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Daily Attendance */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Weekly Attendance Pattern</CardTitle>
          <CardDescription>Daily gym visits for the current week</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="day" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: `1px solid var(--color-border)`,
                  borderRadius: "var(--radius)",
                }}
              />
              <Bar dataKey="attendance" fill="var(--color-chart-1)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Key Metrics Table */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Key Performance Indicators</CardTitle>
          <CardDescription>Essential metrics for gym operations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Metric</th>
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Current</th>
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Previous</th>
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Change</th>
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    metric: "Member Retention Rate",
                    current: "85%",
                    previous: "81%",
                    change: "+4%",
                    status: "positive",
                  },
                  {
                    metric: "Class Attendance Rate",
                    current: "78%",
                    previous: "72%",
                    change: "+6%",
                    status: "positive",
                  },
                  {
                    metric: "Average Revenue Per Member",
                    current: "$38.62",
                    previous: "$35.20",
                    change: "+9.7%",
                    status: "positive",
                  },
                  {
                    metric: "New Member Acquisition",
                    current: "24",
                    previous: "18",
                    change: "+33%",
                    status: "positive",
                  },
                  { metric: "Churn Rate", current: "2.1%", previous: "3.5%", change: "-1.4%", status: "positive" },
                ].map((item, idx) => (
                  <tr key={idx} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 text-foreground font-medium">{item.metric}</td>
                    <td className="py-3 px-4 text-foreground">{item.current}</td>
                    <td className="py-3 px-4 text-muted-foreground">{item.previous}</td>
                    <td className="py-3 px-4 text-chart-1 font-semibold">{item.change}</td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1 rounded-full text-sm font-semibold bg-chart-1/10 text-chart-1">
                        {item.status === "positive" ? "Improving" : "Declining"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
