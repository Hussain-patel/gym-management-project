"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface MemberFormProps {
  member?: any
  onSubmit: (member: any) => void
  onCancel: () => void
}

export default function MemberForm({ member, onSubmit, onCancel }: MemberFormProps) {
  const [formData, setFormData] = useState(
    member || {
      name: "",
      email: "",
      phone: "",
      joinDate: new Date().toISOString().split("T")[0],
      membershipType: "Standard",
      status: "active",
      lastVisit: new Date().toISOString().split("T")[0],
    },
  )

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Full Name</label>
          <Input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Email</label>
          <Input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Phone</label>
          <Input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="555-0101"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Join Date</label>
          <Input type="date" name="joinDate" value={formData.joinDate} onChange={handleChange} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Membership Type</label>
          <select
            name="membershipType"
            value={formData.membershipType}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground"
          >
            <option>Basic</option>
            <option>Standard</option>
            <option>Premium</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground"
          >
            <option>active</option>
            <option>inactive</option>
            <option>suspended</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
          {member ? "Update Member" : "Add Member"}
        </Button>
        <Button type="button" onClick={onCancel} className="bg-muted hover:bg-muted/80 text-foreground">
          Cancel
        </Button>
      </div>
    </form>
  )
}
