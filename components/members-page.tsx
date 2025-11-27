"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, Plus, Edit, Trash2, Eye } from "lucide-react"
import MemberForm from "./member-form"
import MemberDetails from "./member-details"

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

const mockMembers: Member[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    phone: "555-0101",
    joinDate: "2024-01-15",
    membershipType: "Premium",
    status: "active",
    lastVisit: "2024-11-26",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "555-0102",
    joinDate: "2023-06-20",
    membershipType: "Standard",
    status: "active",
    lastVisit: "2024-11-25",
  },
  {
    id: "3",
    name: "Mike Chen",
    email: "mike@example.com",
    phone: "555-0103",
    joinDate: "2024-03-10",
    membershipType: "Premium",
    status: "inactive",
    lastVisit: "2024-10-15",
  },
  {
    id: "4",
    name: "Emily Brown",
    email: "emily@example.com",
    phone: "555-0104",
    joinDate: "2024-05-05",
    membershipType: "Basic",
    status: "active",
    lastVisit: "2024-11-26",
  },
  {
    id: "5",
    name: "David Wilson",
    email: "david@example.com",
    phone: "555-0105",
    joinDate: "2023-12-01",
    membershipType: "Standard",
    status: "suspended",
    lastVisit: "2024-09-10",
  },
]

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>(mockMembers)
  const [searchTerm, setSearchTerm] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [selectedMember, setSelectedMember] = useState<Member | null>(null)
  const [editingMember, setEditingMember] = useState<Member | null>(null)

  const filteredMembers = members.filter(
    (member) =>
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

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

  const handleAddMember = (newMember: Omit<Member, "id">) => {
    if (editingMember) {
      setMembers(members.map((m) => (m.id === editingMember.id ? { ...newMember, id: editingMember.id } : m)))
      setEditingMember(null)
    } else {
      setMembers([...members, { ...newMember, id: Date.now().toString() }])
    }
    setShowForm(false)
  }

  const handleDeleteMember = (id: string) => {
    setMembers(members.filter((m) => m.id !== id))
  }

  if (selectedMember) {
    return (
      <MemberDetails
        member={selectedMember}
        onBack={() => setSelectedMember(null)}
        onEdit={(member) => {
          setEditingMember(member)
          setSelectedMember(null)
          setShowForm(true)
        }}
      />
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">Members</h2>
        <Button
          onClick={() => {
            setEditingMember(null)
            setShowForm(true)
          }}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Member
        </Button>
      </div>

      {showForm && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle>{editingMember ? "Edit Member" : "Add New Member"}</CardTitle>
            <CardDescription>
              {editingMember ? "Update member information" : "Fill in the details below to add a new member"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <MemberForm
              member={editingMember}
              onSubmit={handleAddMember}
              onCancel={() => {
                setShowForm(false)
                setEditingMember(null)
              }}
            />
          </CardContent>
        </Card>
      )}

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Member Directory</CardTitle>
          <CardDescription>Manage and view all gym members</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Search Bar */}
          <div className="mb-6 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or email..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Members Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Name</th>
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Email</th>
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Membership</th>
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Status</th>
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Last Visit</th>
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 text-foreground">{member.name}</td>
                    <td className="py-3 px-4 text-muted-foreground">{member.email}</td>
                    <td className="py-3 px-4">
                      <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary">
                        {member.membershipType}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(member.status)}`}
                      >
                        {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground text-sm">{member.lastVisit}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedMember(member)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                          title="View details"
                        >
                          <Eye className="w-4 h-4 text-foreground" />
                        </button>
                        <button
                          onClick={() => {
                            setEditingMember(member)
                            setShowForm(true)
                          }}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                          title="Edit member"
                        >
                          <Edit className="w-4 h-4 text-foreground" />
                        </button>
                        <button
                          onClick={() => handleDeleteMember(member.id)}
                          className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                          title="Delete member"
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredMembers.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No members found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
