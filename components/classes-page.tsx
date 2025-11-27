"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Edit, Trash2, Users, Clock } from "lucide-react"
import ClassForm from "./class-form"

interface GymClass {
  id: string
  name: string
  instructor: string
  day: string
  startTime: string
  endTime: string
  capacity: number
  enrolled: number
  level: "beginner" | "intermediate" | "advanced"
  room: string
}

const mockClasses: GymClass[] = [
  {
    id: "1",
    name: "Morning Yoga",
    instructor: "Sarah Johnson",
    day: "Monday",
    startTime: "07:00",
    endTime: "08:00",
    capacity: 20,
    enrolled: 18,
    level: "beginner",
    room: "Studio A",
  },
  {
    id: "2",
    name: "HIIT Training",
    instructor: "Mike Chen",
    day: "Tuesday",
    startTime: "18:00",
    endTime: "19:00",
    capacity: 25,
    enrolled: 24,
    level: "intermediate",
    room: "Studio B",
  },
  {
    id: "3",
    name: "Spin Class",
    instructor: "Emily Brown",
    day: "Wednesday",
    startTime: "17:30",
    endTime: "18:30",
    capacity: 30,
    enrolled: 28,
    level: "intermediate",
    room: "Spin Room",
  },
  {
    id: "4",
    name: "CrossFit",
    instructor: "David Wilson",
    day: "Thursday",
    startTime: "19:00",
    endTime: "20:00",
    capacity: 15,
    enrolled: 14,
    level: "advanced",
    room: "CrossFit Box",
  },
  {
  id: "5",
  name: "Pilates",
  instructor: "Sarah Johnson",
  day: "Friday",
  startTime: "10:00",
  endTime: "11:00",
  capacity: 20,
  enrolled: 15,
  level: "beginner",
  room: "Studio A",
},

{
  id: "6",
  name: "Zumba Dance",
  instructor: "Anita Verma",
  day: "Saturday",
  startTime: "05:00",
  endTime: "06:00",
  capacity: 35,
  enrolled: 29,
  level: "beginner",
  room: "Studio A",
},


]

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

export default function ClassesPage() {
  const [classes, setClasses] = useState<GymClass[]>(mockClasses)
  const [showForm, setShowForm] = useState(false)
  const [editingClass, setEditingClass] = useState<GymClass | null>(null)
  const [selectedDay, setSelectedDay] = useState("Monday")

  const filteredClasses = classes.filter((c) => c.day === selectedDay)

  const handleAddClass = (newClass: Omit<GymClass, "id">) => {
    if (editingClass) {
      setClasses(classes.map((c) => (c.id === editingClass.id ? { ...newClass, id: editingClass.id } : c)))
      setEditingClass(null)
    } else {
      setClasses([...classes, { ...newClass, id: Date.now().toString() }])
    }
    setShowForm(false)
  }

  const handleDeleteClass = (id: string) => {
    setClasses(classes.filter((c) => c.id !== id))
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case "beginner":
        return "bg-chart-1/10 text-chart-1"
      case "intermediate":
        return "bg-accent/10 text-accent"
      case "advanced":
        return "bg-destructive/10 text-destructive"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">Class Schedule</h2>
        <Button
          onClick={() => {
            setEditingClass(null)
            setShowForm(true)
          }}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Class
        </Button>
      </div>

      {showForm && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle>{editingClass ? "Edit Class" : "Add New Class"}</CardTitle>
            <CardDescription>
              {editingClass ? "Update class information" : "Fill in the details below to add a new class"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ClassForm
              gymClass={editingClass}
              onSubmit={handleAddClass}
              onCancel={() => {
                setShowForm(false)
                setEditingClass(null)
              }}
            />
          </CardContent>
        </Card>
      )}

      {/* Day Selector */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Select Day</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedDay === day
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted hover:bg-muted/80 text-foreground"
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredClasses.map((gymClass) => (
          <Card key={gymClass.id} className="border-border hover:border-primary/50 transition-colors">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{gymClass.name}</h3>
                  <p className="text-sm text-muted-foreground">by {gymClass.instructor}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>
                      {gymClass.startTime} - {gymClass.endTime}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Users className="w-4 h-4 text-primary" />
                    <span>
                      {gymClass.enrolled} / {gymClass.capacity} enrolled
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">Room: {gymClass.room}</p>
                </div>

                <div className="flex gap-2">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${getLevelColor(gymClass.level)}`}>
                    {gymClass.level.charAt(0).toUpperCase() + gymClass.level.slice(1)}
                  </span>
                  <div className="flex-1 bg-muted rounded h-2">
                    <div
                      className="bg-primary rounded h-full transition-all"
                      style={{ width: `${(gymClass.enrolled / gymClass.capacity) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => {
                      setEditingClass(gymClass)
                      setShowForm(true)
                    }}
                    className="flex-1 p-2 hover:bg-muted rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Edit className="w-4 h-4 text-foreground" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteClass(gymClass.id)}
                    className="flex-1 p-2 hover:bg-destructive/10 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                    Delete
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredClasses.length === 0 && (
        <Card className="border-border">
          <CardContent className="py-12">
            <p className="text-center text-muted-foreground">No classes scheduled for {selectedDay}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
