"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, Plus, Send } from "lucide-react"
import PaymentForm from "./payment-form"

interface Invoice {
  id: string
  memberId: string
  memberName: string
  amount: number
  dueDate: string
  issueDate: string
  status: "paid" | "pending" | "overdue"
  type: string
}

interface MembershipPlan {
  id: string
  name: string
  price: number
  duration: string
  features: string[]
}

const mockInvoices: Invoice[] = [
  {
    id: "INV-001",
    memberId: "1",
    memberName: "John Doe",
    amount: 99.99,
    dueDate: "2024-12-15",
    issueDate: "2024-11-15",
    status: "paid",
    type: "Premium Monthly",
  },
  {
    id: "INV-002",
    memberId: "2",
    memberName: "Sarah Johnson",
    amount: 59.99,
    dueDate: "2024-12-01",
    issueDate: "2024-11-01",
    status: "pending",
    type: "Standard Monthly",
  },
  {
    id: "INV-003",
    memberId: "3",
    memberName: "Mike Chen",
    amount: 99.99,
    dueDate: "2024-11-20",
    issueDate: "2024-10-20",
    status: "overdue",
    type: "Premium Monthly",
  },
  {
    id: "INV-004",
    memberId: "4",
    memberName: "Emily Brown",
    amount: 29.99,
    dueDate: "2024-12-05",
    issueDate: "2024-11-05",
    status: "paid",
    type: "Basic Monthly",
  },
]

const membershipPlans: MembershipPlan[] = [
  {
    id: "1",
    name: "Basic",
    price: 29.99,
    duration: "Monthly",
    features: ["Gym access", "Locker access", "Basic equipment"],
  },
  {
    id: "2",
    name: "Standard",
    price: 59.99,
    duration: "Monthly",
    features: ["All Basic features", "Classes included", "Personal training (2/month)"],
  },
  {
    id: "3",
    name: "Premium",
    price: 99.99,
    duration: "Monthly",
    features: ["All Standard features", "Unlimited personal training", "Nutrition consultation", "Priority booking"],
  },
]

export default function BillingPage() {
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [showPaymentForm, setShowPaymentForm] = useState(false)
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)

  const filteredInvoices = statusFilter === "all" ? invoices : invoices.filter((inv) => inv.status === statusFilter)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-chart-1/10 text-chart-1"
      case "pending":
        return "bg-accent/10 text-accent"
      case "overdue":
        return "bg-destructive/10 text-destructive"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const totalRevenue = invoices.filter((inv) => inv.status === "paid").reduce((sum, inv) => sum + inv.amount, 0)

  const pendingAmount = invoices
    .filter((inv) => inv.status === "pending" || inv.status === "overdue")
    .reduce((sum, inv) => sum + inv.amount, 0)

  const handlePayment = (amount: number) => {
    if (selectedInvoice) {
      setInvoices(invoices.map((inv) => (inv.id === selectedInvoice.id ? { ...inv, status: "paid" } : inv)))
      setSelectedInvoice(null)
      setShowPaymentForm(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">Billing & Payments</h2>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Total Revenue</p>
            <p className="text-3xl font-bold text-chart-1">${totalRevenue.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground mt-2">Paid invoices</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Pending Payments</p>
            <p className="text-3xl font-bold text-accent">${pendingAmount.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground mt-2">
              {invoices.filter((inv) => inv.status !== "paid").length} invoices
            </p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Overdue Amount</p>
            <p className="text-3xl font-bold text-destructive">
              $
              {invoices
                .filter((inv) => inv.status === "overdue")
                .reduce((sum, inv) => sum + inv.amount, 0)
                .toFixed(2)}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {invoices.filter((inv) => inv.status === "overdue").length} overdue
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Membership Plans */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Membership Plans</CardTitle>
          <CardDescription>Available subscription options for members</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {membershipPlans.map((plan) => (
              <div
                key={plan.id}
                className="border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
              >
                <h3 className="text-lg font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.duration}</p>
                <p className="text-3xl font-bold text-primary mb-4">${plan.price}</p>
                <ul className="space-y-2 mb-4">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-foreground flex items-start gap-2">
                      <span className="text-primary mt-1">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Select Plan</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Invoices Section */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b border-border">
          <div>
            <CardTitle>Invoices</CardTitle>
            <CardDescription>Manage member payments and invoices</CardDescription>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Plus className="w-4 h-4 mr-2" />
            Create Invoice
          </Button>
        </CardHeader>
        <CardContent className="pt-6">
          {/* Filter */}
          <div className="mb-6 flex flex-wrap gap-2">
            <Button
              onClick={() => setStatusFilter("all")}
              variant={statusFilter === "all" ? "default" : "outline"}
              className={statusFilter === "all" ? "bg-primary text-primary-foreground" : ""}
            >
              All
            </Button>
            <Button
              onClick={() => setStatusFilter("paid")}
              variant={statusFilter === "paid" ? "default" : "outline"}
              className={statusFilter === "paid" ? "bg-chart-1 text-chart-1 hover:bg-chart-1/90" : ""}
            >
              Paid
            </Button>
            <Button
              onClick={() => setStatusFilter("pending")}
              variant={statusFilter === "pending" ? "default" : "outline"}
              className={statusFilter === "pending" ? "bg-accent text-accent hover:bg-accent/90" : ""}
            >
              Pending
            </Button>
            <Button
              onClick={() => setStatusFilter("overdue")}
              variant={statusFilter === "overdue" ? "default" : "outline"}
              className={statusFilter === "overdue" ? "bg-destructive text-destructive hover:bg-destructive/90" : ""}
            >
              Overdue
            </Button>
          </div>

          {/* Invoices Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Invoice ID</th>
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Member</th>
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Type</th>
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Amount</th>
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Status</th>
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Due Date</th>
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInvoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 text-foreground font-medium">{invoice.id}</td>
                    <td className="py-3 px-4 text-foreground">{invoice.memberName}</td>
                    <td className="py-3 px-4 text-muted-foreground">{invoice.type}</td>
                    <td className="py-3 px-4 text-foreground font-semibold">${invoice.amount.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(invoice.status)}`}
                      >
                        {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{invoice.dueDate}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        {invoice.status !== "paid" && (
                          <button
                            onClick={() => {
                              setSelectedInvoice(invoice)
                              setShowPaymentForm(true)
                            }}
                            className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
                            title="Mark as paid"
                          >
                            <Send className="w-4 h-4 text-primary" />
                          </button>
                        )}
                        <button className="p-2 hover:bg-muted rounded-lg transition-colors" title="Download invoice">
                          <Download className="w-4 h-4 text-foreground" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredInvoices.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No invoices found</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Payment Modal */}
      {showPaymentForm && selectedInvoice && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4">
          <Card className="w-full max-w-md border-border">
            <CardHeader className="border-b border-border pb-4">
              <CardTitle>Process Payment</CardTitle>
              <CardDescription>Invoice {selectedInvoice.id}</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <PaymentForm
                invoice={selectedInvoice}
                onSubmit={handlePayment}
                onCancel={() => {
                  setShowPaymentForm(false)
                  setSelectedInvoice(null)
                }}
              />
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
