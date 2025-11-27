"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Edit, Trash2, Award } from "lucide-react"
import TrainerForm from "./trainer-form"
import TrainerDetails from "./trainer-details"

interface Trainer {
  id: string
  name: string
  email: string
  phone: string
  specialization: string
  certifications: string[]
  experience: number
  classes: number
  bio: string
  hireDate: string
  status: "active" | "inactive"
}

const mockTrainers: Trainer[] = [
  {
    id: "1",
    name: "Mike Chen",
    email: "mike.chen@fitflow.com",
    phone: "555-0201",
    specialization: "HIIT & Cardio",
    certifications: ["ACE", "ISSN-SNS"],
    experience: 5,
    classes: 12,
    bio: "Certified fitness trainer specializing in high-intensity interval training and cardiovascular conditioning.",
    hireDate: "2022-03-15",
    status: "active",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah.johnson@fitflow.com",
    phone: "555-0202",
    specialization: "Yoga & Flexibility",
    certifications: ["RYT-500", "Yin Yoga Specialist"],
    experience: 8,
    classes: 8,
    bio: "Experienced yoga instructor with a focus on flexibility training and mindfulness practices.",
    hireDate: "2020-06-01",
    status: "active",
  },
  {
    id: "3",
    name: "David Wilson",
    email: "david.wilson@fitflow.com",
    phone: "555-0203",
    specialization: "Strength Training",
    certifications: ["CSCS", "CPT", "ISSN-SNS"],
    experience: 10,
    classes: 15,
    bio: "Expert strength and conditioning coach with extensive experience in powerlifting and bodybuilding.",
    hireDate: "2019-01-10",
    status: "active",
  },
  {
    id: "4",
    name: "Emily Brown",
    email: "emily.brown@fitflow.com",
    phone: "555-0204",
    specialization: "Pilates & Core",
    certifications: ["Pilates Certification", "CPT"],
    experience: 6,
    classes: 10,
    bio: "Certified Pilates instructor specializing in core strengthening and postural improvement.",
    hireDate: "2021-09-20",
    status: "active",
  },
]

export default function TrainersPage() {
  const [trainers, setTrainers] = useState<Trainer[]>(mockTrainers)
  const [searchTerm, setSearchTerm] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null)
  const [editingTrainer, setEditingTrainer] = useState<Trainer | null>(null)

  const filteredTrainers = trainers.filter(
    (trainer) =>
      trainer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trainer.specialization.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddTrainer = (newTrainer: Omit<Trainer, "id">) => {
    if (editingTrainer) {
      setTrainers(trainers.map((t) => (t.id === editingTrainer.id ? { ...newTrainer, id: editingTrainer.id } : t)))
      setEditingTrainer(null)
    } else {
      setTrainers([...trainers, { ...newTrainer, id: Date.now().toString() }])
    }
    setShowForm(false)
  }

  const handleDeleteTrainer = (id: string) => {
    setTrainers(trainers.filter((t) => t.id !== id))
  }

  if (selectedTrainer) {
    return (
      <TrainerDetails
        trainer={selectedTrainer}
        onBack={() => setSelectedTrainer(null)}
        onEdit={(trainer) => {
          setEditingTrainer(trainer)
          setSelectedTrainer(null)
          setShowForm(true)
        }}
      />
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">Trainers</h2>
        <Button
          onClick={() => {
            setEditingTrainer(null)
            setShowForm(true)
          }}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Trainer
        </Button>
      </div>

      {showForm && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle>{editingTrainer ? "Edit Trainer" : "Add New Trainer"}</CardTitle>
            <CardDescription>
              {editingTrainer ? "Update trainer information" : "Fill in the details below to add a new trainer"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TrainerForm
              trainer={editingTrainer}
              onSubmit={handleAddTrainer}
              onCancel={() => {
                setShowForm(false)
                setEditingTrainer(null)
              }}
            />
          </CardContent>
        </Card>
      )}

      {/* Search Bar */}
      <Card className="border-border">
        <CardContent className="p-6">
          <div className="relative">
            <Input
              placeholder="Search by name or specialization..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Trainers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTrainers.map((trainer) => (
          <Card
            key={trainer.id}
            className="border-border hover:border-primary/50 transition-colors cursor-pointer"
            onClick={() => setSelectedTrainer(trainer)}
          >
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Header */}
                <div>
                  <h3 className="text-lg font-bold text-foreground">{trainer.name}</h3>
                  <p className="text-sm text-muted-foreground">{trainer.specialization}</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-muted p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Experience</p>
                    <p className="text-lg font-semibold text-foreground">{trainer.experience}y</p>
                  </div>
                  <div className="bg-muted p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Classes</p>
                    <p className="text-lg font-semibold text-foreground">{trainer.classes}</p>
                  </div>
                </div>

                {/* Certifications */}
                <div>
                  <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    Certifications
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {trainer.certifications.map((cert, idx) => (
                      <span key={idx} className="px-2 py-1 rounded text-xs font-semibold bg-primary/10 text-primary">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Status Badge */}
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      trainer.status === "active" ? "bg-chart-1/10 text-chart-1" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {trainer.status.charAt(0).toUpperCase() + trainer.status.slice(1)}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setEditingTrainer(trainer)
                      setShowForm(true)
                    }}
                    className="flex-1 p-2 hover:bg-muted rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Edit className="w-4 h-4 text-foreground" />
                    Edit
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDeleteTrainer(trainer.id)
                    }}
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

      {filteredTrainers.length === 0 && (
        <Card className="border-border">
          <CardContent className="py-12">
            <p className="text-center text-muted-foreground">No trainers found</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
