"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface ClassFormProps {
  gymClass?: any
  onSubmit: (gymClass: any) => void
  onCancel: () => void
}

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

export default function ClassForm({ gymClass, onSubmit, onCancel }: ClassFormProps) {
  const [formData, setFormData] = useState(
    gymClass || {
      name: "",
      instructor: "",
      day: "Monday",
      startTime: "09:00",
      endTime: "10:00",
      capacity: 20,
      enrolled: 0,
      level: "beginner",
      room: "",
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
          <label className="block text-sm font-medium text-foreground mb-1">Class Name</label>
          <Input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Morning Yoga"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Instructor</label>
          <Input
            type="text"
            name="instructor"
            value={formData.instructor}
            onChange={handleChange}
            placeholder="e.g., John Doe"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Day</label>
          <select
            name="day"
            value={formData.day}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground"
          >
            {days.map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Room</label>
          <Input
            type="text"
            name="room"
            value={formData.room}
            onChange={handleChange}
            placeholder="e.g., Studio A"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Start Time</label>
          <Input type="time" name="startTime" value={formData.startTime} onChange={handleChange} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">End Time</label>
          <Input type="time" name="endTime" value={formData.endTime} onChange={handleChange} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Capacity</label>
          <Input
            type="number"
            name="capacity"
            value={formData.capacity}
            onChange={handleChange}
            placeholder="20"
            min="1"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Enrolled</label>
          <Input
            type="number"
            name="enrolled"
            value={formData.enrolled}
            onChange={handleChange}
            placeholder="0"
            min="0"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Level</label>
          <select
            name="level"
            value={formData.level}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
          {gymClass ? "Update Class" : "Add Class"}
        </Button>
        <Button type="button" onClick={onCancel} className="bg-muted hover:bg-muted/80 text-foreground">
          Cancel
        </Button>
      </div>
    </form>
  )
}
