"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface TrainerFormProps {
  trainer?: any
  onSubmit: (trainer: any) => void
  onCancel: () => void
}

export default function TrainerForm({ trainer, onSubmit, onCancel }: TrainerFormProps) {
  const [formData, setFormData] = useState(
    trainer || {
      name: "",
      email: "",
      phone: "",
      specialization: "",
      certifications: [],
      experience: 0,
      classes: 0,
      bio: "",
      hireDate: new Date().toISOString().split("T")[0],
      status: "active",
    },
  )

  const [certInput, setCertInput] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: name === "experience" || name === "classes" ? Number.parseInt(value) : value,
    })
  }

  const handleAddCert = () => {
    if (certInput.trim()) {
      setFormData({
        ...formData,
        certifications: [...formData.certifications, certInput],
      })
      setCertInput("")
    }
  }

  const handleRemoveCert = (idx: number) => {
    setFormData({
      ...formData,
      certifications: formData.certifications.filter((_: any, i: number) => i !== idx),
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
            placeholder="John Smith"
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
            placeholder="john@fitflow.com"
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
            placeholder="555-0201"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Specialization</label>
          <Input
            type="text"
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
            placeholder="e.g., HIIT & Cardio"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Years of Experience</label>
          <Input
            type="number"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            placeholder="5"
            min="0"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Classes Led</label>
          <Input
            type="number"
            name="classes"
            value={formData.classes}
            onChange={handleChange}
            placeholder="12"
            min="0"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Hire Date</label>
          <Input type="date" name="hireDate" value={formData.hireDate} onChange={handleChange} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Bio */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">Bio</label>
        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          placeholder="Brief description about the trainer..."
          className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground min-h-24"
        />
      </div>

      {/* Certifications */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Certifications</label>
        <div className="flex gap-2 mb-2">
          <Input
            type="text"
            value={certInput}
            onChange={(e) => setCertInput(e.target.value)}
            placeholder="e.g., ACE, ISSN-SNS"
          />
          <Button type="button" onClick={handleAddCert} className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.certifications.map((cert: string, idx: number) => (
            <div
              key={idx}
              className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold flex items-center gap-2"
            >
              {cert}
              <button type="button" onClick={() => handleRemoveCert(idx)} className="hover:text-primary/60">
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
          {trainer ? "Update Trainer" : "Add Trainer"}
        </Button>
        <Button type="button" onClick={onCancel} className="bg-muted hover:bg-muted/80 text-foreground">
          Cancel
        </Button>
      </div>
    </form>
  )
}
