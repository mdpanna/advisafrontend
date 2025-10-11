"use client"

import { useState } from "react"
import { SOPForm } from "@/components/sops/sop-form"
import { SOPTable } from "@/components/sops/sop-table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Upload, Users, BookOpen } from "lucide-react"

// Mock data
const mockSOPs = [
  {
    id: "1",
    fileName: "SOP_Stanford_Dr_Smith.pdf",
    opportunityId: "opp1",
    professorName: "Dr. John Smith",
    university: "Stanford University",
    uploadDate: new Date("2024-01-15"),
    fileSize: 1536000, // 1.5MB
    status: 'active' as const
  },
  {
    id: "2", 
    fileName: "SOP_MIT_Dr_Johnson.pdf",
    opportunityId: "opp2",
    professorName: "Dr. Sarah Johnson",
    university: "MIT",
    uploadDate: new Date("2024-01-10"),
    fileSize: 1843200, // 1.8MB
    status: 'active' as const
  },
  {
    id: "3",
    fileName: "SOP_Harvard_Dr_Wilson.pdf", 
    opportunityId: "opp3",
    professorName: "Dr. Michael Wilson",
    university: "Harvard University",
    uploadDate: new Date("2024-01-05"),
    fileSize: 2048000, // 2MB
    status: 'archived' as const
  }
]

const mockAvailableOpportunities = [
  {
    id: "opp4",
    professorName: "Dr. Emily Chen",
    university: "UC Berkeley"
  },
  {
    id: "opp5", 
    professorName: "Dr. Robert Davis",
    university: "Princeton University"
  },
  {
    id: "opp6",
    professorName: "Dr. Lisa Wang",
    university: "Yale University"
  }
]

interface SOPFormData {
  opportunityId: string
  file: File | null
  fileName: string
}

interface SOP {
  id: string
  fileName: string
  opportunityId: string
  professorName: string
  university: string
  uploadDate: Date
  fileSize: number
  status: 'active' | 'archived'
}

export default function SOPsPage() {
  const [sops, setSOPs] = useState(mockSOPs)

  const handleAddSOP = (data: SOPFormData) => {
    const newSOP = {
      id: Date.now().toString(),
      fileName: data.fileName,
      opportunityId: data.opportunityId,
      professorName: mockAvailableOpportunities.find(opp => opp.id === data.opportunityId)?.professorName || "Unknown",
      university: mockAvailableOpportunities.find(opp => opp.id === data.opportunityId)?.university || "Unknown",
      uploadDate: new Date(),
      fileSize: data.file?.size || 0,
      status: 'active' as const
    }
    setSOPs(prev => [newSOP, ...prev])
  }

  const handleEditSOP = (sop: SOP) => {
    console.log("Edit SOP:", sop)
    // Implementation for editing SOP
  }

  const handleDeleteSOPs = (sopIds: string[]) => {
    setSOPs(prev => prev.filter(sop => !sopIds.includes(sop.id)))
  }

  const handleViewSOP = (sop: SOP) => {
    console.log("View SOP:", sop)
    // Implementation for viewing SOP
  }

  const handleDownloadSOP = (sop: SOP) => {
    console.log("Download SOP:", sop)
    // Implementation for downloading SOP
  }

  const stats = {
    total: sops.length,
    active: sops.filter(sop => sop.status === 'active').length,
    archived: sops.filter(sop => sop.status === 'archived').length
  }

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Statement of Purpose Management</h1>
          <p className="text-gray-600">Upload and manage your tailored SOPs for different opportunities</p>
        </div>
        <SOPForm 
          onSubmit={handleAddSOP}
          availableOpportunities={mockAvailableOpportunities}
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total SOPs</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              All uploaded SOPs
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active SOPs</CardTitle>
            <Upload className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.active}</div>
            <p className="text-xs text-muted-foreground">
              Currently in use
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Opportunities</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{mockAvailableOpportunities.length}</div>
            <p className="text-xs text-muted-foreground">
              Without SOPs uploaded
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Your Statements of Purpose</CardTitle>
              <CardDescription>
                Manage all your tailored SOPs in one place
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline">
                {stats.active} Active
              </Badge>
              <Badge variant="secondary">
                {stats.archived} Archived
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <SOPTable
            sops={sops}
            onEdit={handleEditSOP}
            onDelete={handleDeleteSOPs}
            onView={handleViewSOP}
            onDownload={handleDownloadSOP}
          />
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <div className="bg-purple-100 p-2 rounded-lg">
              <BookOpen className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium text-purple-900 mb-1">SOP Writing Best Practices</h3>
              <ul className="text-sm text-purple-700 space-y-1">
                <li>• Tailor each SOP to the specific professor and research area</li>
                <li>• Highlight relevant experience and research interests</li>
                <li>• Explain why you want to work with that particular professor</li>
                <li>• Keep it concise but compelling (1-2 pages typically)</li>
                <li>• Proofread carefully for grammar and clarity</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}