"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { 
  Search, 
  Filter, 
  Trash2, 
  Edit, 
  Eye, 
  MoreHorizontal,
  User,
  Building,
  Globe,
  Mail,
  Calendar,
  BookOpen,
  DollarSign,
  Link as LinkIcon,
  PieChart
} from "lucide-react"

interface Opportunity {
  id: string
  professorName: string
  universityName: string
  country: string
  profileUrl: string
  email: string
  researchInterests: string
  nextSemester: string
  researchLab: string
  admissionCriteria: string
  scholarships: string
  status: 'not-replied' | 'accepted' | 'rejected' | 'changes-needed' | 'deferred' | 'redirect-to-phd'
  createdAt: string
  matchPercentage?: number
}

// Mock data
const mockOpportunities: Opportunity[] = [
  {
    id: "1",
    professorName: "Dr. John Smith",
    universityName: "Stanford University",
    country: "United States",
    profileUrl: "https://stanford.edu/faculty/johnsmith",
    email: "johnsmith@stanford.edu",
    researchInterests: "Machine Learning, Computer Vision, Natural Language Processing",
    nextSemester: "01-09-2024",
    researchLab: "AI Research Lab",
    admissionCriteria: "GPA 3.8+, GRE 320+, Publications preferred",
    scholarships: "Research Assistantship, Teaching Assistantship",
    status: "not-replied",
    createdAt: "2024-01-15",
    matchPercentage: 85
  },
  {
    id: "2",
    professorName: "Dr. Sarah Johnson",
    universityName: "MIT",
    country: "United States",
    profileUrl: "https://mit.edu/faculty/sarahjohnson",
    email: "sarahjohnson@mit.edu",
    researchInterests: "Robotics, Control Systems, Autonomous Vehicles",
    nextSemester: "01-02-2024",
    researchLab: "Robotics Lab",
    admissionCriteria: "Strong mathematical background, Programming skills",
    scholarships: "Full funding available",
    status: "accepted",
    createdAt: "2024-01-10",
    matchPercentage: 92
  },
  {
    id: "3",
    professorName: "Dr. Michael Brown",
    universityName: "University of Cambridge",
    country: "United Kingdom",
    profileUrl: "https://cambridge.ac.uk/faculty/michaelbrown",
    email: "michaelbrown@cambridge.ac.uk",
    researchInterests: "Quantum Computing, Cryptography, Information Theory",
    nextSemester: "01-10-2024",
    researchLab: "Quantum Computing Lab",
    admissionCriteria: "Physics or Computer Science background",
    scholarships: "Cambridge International Scholarship",
    status: "changes-needed",
    createdAt: "2024-01-05",
    matchPercentage: 67
  }
]

const statusColors = {
  'not-replied': 'bg-gray-100 text-gray-800',
  'accepted': 'bg-green-100 text-green-800',
  'rejected': 'bg-red-100 text-red-800',
  'changes-needed': 'bg-yellow-100 text-yellow-800',
  'deferred': 'bg-blue-100 text-blue-800',
  'redirect-to-phd': 'bg-purple-100 text-purple-800'
}

const statusLabels = {
  'not-replied': 'Not Replied',
  'accepted': 'Accepted',
  'rejected': 'Rejected',
  'changes-needed': 'Changes Needed',
  'deferred': 'Deferred',
  'redirect-to-phd': 'Redirect to PhD'
}

export function OpportunitiesTable() {
  const [opportunities] = useState<Opportunity[]>(mockOpportunities)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  const filteredOpportunities = opportunities.filter(opp => {
    const matchesSearch = opp.professorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         opp.universityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         opp.country.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === "all" || opp.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(filteredOpportunities.map(opp => opp.id))
    } else {
      setSelectedIds([])
    }
  }

  const handleSelectOne = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds(prev => [...prev, id])
    } else {
      setSelectedIds(prev => prev.filter(selectedId => selectedId !== id))
    }
  }

  const handleRowClick = (opportunity: Opportunity) => {
    setSelectedOpportunity(opportunity)
    setIsDetailsOpen(true)
  }

  const handleBulkDelete = () => {
    // Simulate bulk delete
    alert(`Deleting ${selectedIds.length} opportunities`)
    setSelectedIds([])
  }

  const handleBulkStatusChange = (newStatus: string) => {
    // Simulate bulk status change
    alert(`Changing status of ${selectedIds.length} opportunities to ${statusLabels[newStatus as keyof typeof statusLabels]}`)
    setSelectedIds([])
  }

  return (
    <div className="space-y-4">
      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search opportunities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="not-replied">Not Replied</SelectItem>
                  <SelectItem value="accepted">Accepted</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="changes-needed">Changes Needed</SelectItem>
                  <SelectItem value="deferred">Deferred</SelectItem>
                  <SelectItem value="redirect-to-phd">Redirect to PhD</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      {selectedIds.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                {selectedIds.length} opportunity(ies) selected
              </span>
              <div className="flex gap-2">
                <Button size="sm" variant="destructive" onClick={handleBulkDelete}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
                <Select onValueChange={handleBulkStatusChange}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Change Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="not-replied">Not Replied</SelectItem>
                    <SelectItem value="accepted">Accepted</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                    <SelectItem value="changes-needed">Changes Needed</SelectItem>
                    <SelectItem value="deferred">Deferred</SelectItem>
                    <SelectItem value="redirect-to-phd">Redirect to PhD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="p-4 text-left w-12">
                    <Checkbox
                      checked={selectedIds.length === filteredOpportunities.length && filteredOpportunities.length > 0}
                      onCheckedChange={handleSelectAll}
                    />
                  </th>
                  <th className="p-4 text-left font-medium">Professor</th>
                  <th className="p-4 text-left font-medium">University</th>
                  <th className="p-4 text-left font-medium">Country</th>
                  <th className="p-4 text-left font-medium">Status</th>
                  <th className="p-4 text-left font-medium">Match</th>
                  <th className="p-4 text-left font-medium">Created</th>
                </tr>
              </thead>
              <tbody>
                {filteredOpportunities.map((opportunity) => (
                  <tr 
                    key={opportunity.id}
                    className="border-b hover:bg-muted/30 cursor-pointer"
                    onClick={() => handleRowClick(opportunity)}
                  >
                    <td className="p-4" onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={selectedIds.includes(opportunity.id)}
                        onCheckedChange={(checked) => handleSelectOne(opportunity.id, checked as boolean)}
                      />
                    </td>
                    <td className="p-4">
                      <div className="font-medium">{opportunity.professorName}</div>
                      <div className="text-sm text-muted-foreground truncate max-w-xs">
                        {opportunity.researchInterests}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium">{opportunity.universityName}</div>
                      {opportunity.researchLab && (
                        <div className="text-sm text-muted-foreground">{opportunity.researchLab}</div>
                      )}
                    </td>
                    <td className="p-4">{opportunity.country}</td>
                    <td className="p-4">
                      <Badge className={statusColors[opportunity.status]}>
                        {statusLabels[opportunity.status]}
                      </Badge>
                    </td>
                    <td className="p-4">
                      {opportunity.matchPercentage && (
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${opportunity.matchPercentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{opportunity.matchPercentage}%</span>
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">
                      {new Date(opportunity.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {filteredOpportunities.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <div className="text-muted-foreground">
              {searchTerm || statusFilter !== "all" 
                ? "No opportunities match your search criteria." 
                : "No opportunities found. Add your first opportunity to get started!"}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Opportunity Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedOpportunity && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  {selectedOpportunity.professorName}
                </DialogTitle>
                <DialogDescription>
                  {selectedOpportunity.universityName} • {selectedOpportunity.country}
                </DialogDescription>
              </DialogHeader>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Contact Information</Label>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{selectedOpportunity.email}</span>
                      </div>
                      {selectedOpportunity.profileUrl && (
                        <div className="flex items-center gap-2">
                          <LinkIcon className="h-4 w-4 text-muted-foreground" />
                          <a 
                            href={selectedOpportunity.profileUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-sm text-blue-600 hover:underline"
                          >
                            View Profile
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Academic Details</Label>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center gap-2">
                        <Building className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{selectedOpportunity.universityName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{selectedOpportunity.country}</span>
                      </div>
                      {selectedOpportunity.researchLab && (
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{selectedOpportunity.researchLab}</span>
                        </div>
                      )}
                      {selectedOpportunity.nextSemester && (
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">Next Semester: {selectedOpportunity.nextSemester}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Research Interests</Label>
                    <p className="mt-2 text-sm">{selectedOpportunity.researchInterests}</p>
                  </div>

                  {selectedOpportunity.admissionCriteria && (
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Admission Criteria</Label>
                      <p className="mt-2 text-sm">{selectedOpportunity.admissionCriteria}</p>
                    </div>
                  )}

                  {selectedOpportunity.scholarships && (
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Available Scholarships</Label>
                      <p className="mt-2 text-sm">{selectedOpportunity.scholarships}</p>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Current Status</Label>
                    <div className="mt-2">
                      <Badge className={statusColors[selectedOpportunity.status]}>
                        {statusLabels[selectedOpportunity.status]}
                      </Badge>
                    </div>
                  </div>

                  {selectedOpportunity.matchPercentage && (
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                        <PieChart className="h-4 w-4" />
                        Research Interest Match
                      </Label>
                      <div className="mt-2">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 bg-gray-200 rounded-full h-3">
                            <div 
                              className="bg-blue-600 h-3 rounded-full" 
                              style={{ width: `${selectedOpportunity.matchPercentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-bold">{selectedOpportunity.matchPercentage}%</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          Based on your research interests in your profile
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2 pt-4">
                    <Button size="sm" className="flex-1">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button size="sm" variant="destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}