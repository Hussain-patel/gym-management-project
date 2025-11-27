"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Edit, Mail, Phone, Calendar, Dumbbell } from "lucide-react"

interface Member {
  id: string
  name: string
  email: string
  phone: string
  joinDate: string
  membershipType: string
  status: "active" | "inactive" | "suspended"
  lastVisit: string
}

interface MemberDetailsProps {
  member: Member
  onBack: () => void
  onEdit: (member: Member) => void
}

export default function MemberDetails({ member, onBack, onEdit }: MemberDetailsProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-chart-1/10 text-chart-1"
      case "inactive":
        return "bg-muted text-muted-foreground"
      case "suspended":
        return "bg-destructive/10 text-destructive"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Members
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Profile Card */}
        <div className="lg:col-span-2">
          <Card className="border-border">
            <CardHeader className="border-b border-border pb-4">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-3xl">{member.name}</CardTitle>
                  <span
                    className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(member.status)}`}
                  >
                    {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                  </span>
                </div>
                <Button
                  onClick={() => onEdit(member)}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-6">
                {/* Contact Information */}
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="text-foreground">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Phone</p>
                        <p className="text-foreground">{member.phone}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Membership Information */}
                <div className="border-t border-border pt-6">
                  <h3 className="text-sm font-semibold text-muted-foreground mb-4">Membership Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Dumbbell className="w-5 h-5 text-accent" />
                      <div>
                        <p className="text-sm text-muted-foreground">Membership Type</p>
                        <p className="text-foreground font-semibold">{member.membershipType}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-accent" />
                      <div>
                        <p className="text-sm text-muted-foreground">Join Date</p>
                        <p className="text-foreground">{member.joinDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-accent" />
                      <div>
                        <p className="text-sm text-muted-foreground">Last Visit</p>
                        <p className="text-foreground">{member.lastVisit}</p>
                      </div>
                    </div>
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
              <h3 className="text-sm font-semibold text-foreground mb-4">Member Since</h3>
              <p className="text-2xl font-bold text-primary">
                {Math.floor((new Date().getTime() - new Date(member.joinDate).getTime()) / (1000 * 60 * 60 * 24 * 30))}{" "}
                months
              </p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="pt-6">
              <h3 className="text-sm font-semibold text-foreground mb-4">Membership</h3>
              <p className="text-lg font-semibold text-primary">{member.membershipType}</p>
              <p className="text-xs text-muted-foreground mt-2">Active Status</p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="pt-6">
              <h3 className="text-sm font-semibold text-foreground mb-4">Activity</h3>
              <p className="text-sm text-muted-foreground">Last visit</p>
              <p className="text-foreground font-semibold">{member.lastVisit}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
