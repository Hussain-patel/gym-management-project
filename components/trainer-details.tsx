"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Edit, Mail, Phone, Award, Users, Briefcase, Calendar } from "lucide-react"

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

interface TrainerDetailsProps {
  trainer: Trainer
  onBack: () => void
  onEdit: (trainer: Trainer) => void
}

export default function TrainerDetails({ trainer, onBack, onEdit }: TrainerDetailsProps) {
  const monthsOnStaff = Math.floor(
    (new Date().getTime() - new Date(trainer.hireDate).getTime()) / (1000 * 60 * 60 * 24 * 30),
  )

  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Trainers
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Profile Card */}
        <div className="lg:col-span-2">
          <Card className="border-border">
            <CardHeader className="border-b border-border pb-4">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-3xl">{trainer.name}</CardTitle>
                  <p className="text-foreground font-semibold mt-1">{trainer.specialization}</p>
                  <span
                    className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-medium ${
                      trainer.status === "active" ? "bg-chart-1/10 text-chart-1" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {trainer.status.charAt(0).toUpperCase() + trainer.status.slice(1)}
                  </span>
                </div>
                <Button
                  onClick={() => onEdit(trainer)}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-6">
                {/* Bio */}
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-3">About</h3>
                  <p className="text-foreground leading-relaxed">{trainer.bio}</p>
                </div>

                {/* Contact Information */}
                <div className="border-t border-border pt-6">
                  <h3 className="text-sm font-semibold text-muted-foreground mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="text-foreground">{trainer.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Phone</p>
                        <p className="text-foreground">{trainer.phone}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Certifications */}
                <div className="border-t border-border pt-6">
                  <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Certifications
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {trainer.certifications.map((cert, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full text-sm font-semibold bg-primary/10 text-primary"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="space-y-4">
          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-2">
                <Briefcase className="w-5 h-5 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Experience</h3>
              </div>
              <p className="text-2xl font-bold text-primary">{trainer.experience}</p>
              <p className="text-xs text-muted-foreground mt-1">Years</p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-accent" />
                <h3 className="text-sm font-semibold text-foreground">Classes Led</h3>
              </div>
              <p className="text-2xl font-bold text-accent">{trainer.classes}</p>
              <p className="text-xs text-muted-foreground mt-1">Total classes</p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="w-5 h-5 text-chart-2" />
                <h3 className="text-sm font-semibold text-foreground">Staff Member Since</h3>
              </div>
              <p className="text-2xl font-bold text-chart-2">{monthsOnStaff}</p>
              <p className="text-xs text-muted-foreground mt-1">Months</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
