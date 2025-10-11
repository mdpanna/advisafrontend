"use client"

import { useState } from "react"
import { CVForm } from "@/components/cvs/cv-form"
import { CVTable } from "@/components/cvs/cv-table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Upload, Users } from "lucide-react"

// Mock data
const mockCVs = [
  {
    id: "1",
    fileName: "CV_Stanford_Dr_Smith.pdf",
    opportunityId: "opp1",
    professorName: "Dr. John Smith",
    university: "Stanford University",
    uploadDate: new Date("2024-01-15"),
    fileSize: 2048000, // 2MB
    status: 'active' as const
  },
  {
    id: "2", 
    fileName: "CV_MIT_Dr_Johnson.pdf",
    opportunityId: "opp2",
    professorName: "Dr. Sarah Johnson",
    university: "MIT",
    uploadDate: new Date("2024-01-10"),
    fileSize: 1536000, // 1.5MB
    status: 'active' as const
  },
  {
    id: "3",
    fileName: "CV_Harvard_Dr_Wilson.pdf", 
    opportunityId: "opp3",
    professorName: "Dr. Michael Wilson",
    university: "Harvard University",
    uploadDate: new Date("2024-01-05"),
    fileSize: 1843200, // 1.8MB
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
  }
]

// Type definitions
interface CV {
  id: string
  fileName: string
  opportunityId: string
  professorName: string
  university: string
  uploadDate: Date
  fileSize: number
  status: 'active' | 'archived'
}

interface CVFormData {
  opportunityId: string
  file: File | null
  fileName: string
}

export default function CVsPage() {
  const [cvs, setCVs] = useState(mockCVs)

  const handleAddCV = (data: CVFormData) => {
    const newCV = {
      id: Date.now().toString(),
      fileName: data.fileName,
      opportunityId: data.opportunityId,
      professorName: mockAvailableOpportunities.find(opp => opp.id === data.opportunityId)?.professorName || "Unknown",
      university: mockAvailableOpportunities.find(opp => opp.id === data.opportunityId)?.university || "Unknown",
      uploadDate: new Date(),
      fileSize: data.file?.size || 0,
      status: 'active' as const
    }
    setCVs(prev => [newCV, ...prev])
  }

  const handleEditCV = (cv: CV) => {
    console.log("Edit CV:", cv)
    // Implementation for editing CV
  }

  const handleDeleteCVs = (cvIds: string[]) => {
    setCVs(prev => prev.filter(cv => !cvIds.includes(cv.id)))
  }

  const handleViewCV = (cv: CV) => {
    console.log("View CV:", cv)
    // Implementation for viewing CV
  }

  const handleDownloadCV = (cv: CV) => {
    console.log("Download CV:", cv)
    // Implementation for downloading CV
  }

  const stats = {
    total: cvs.length,
    active: cvs.filter(cv => cv.status === 'active').length,
    archived: cvs.filter(cv => cv.status === 'archived').length
  }

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">CV Management</h1>
          <p className="text-gray-600">Upload and manage your tailored CVs for different opportunities</p>
        </div>
        <CVForm 
          onSubmit={handleAddCV}
          availableOpportunities={mockAvailableOpportunities}
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total CVs</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              All uploaded CVs
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active CVs</CardTitle>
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
              Without CVs uploaded
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Your CVs</CardTitle>
              <CardDescription>
                Manage all your tailored CVs in one place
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
          <CVTable
            cvs={cvs}
            onEdit={handleEditCV}
            onDelete={handleDeleteCVs}
            onView={handleViewCV}
            onDownload={handleDownloadCV}
          />
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium text-blue-900 mb-1">CV Management Tips</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Upload tailored CVs for each specific opportunity</li>
                <li>• Use clear naming conventions (Professor_University_CV.pdf)</li>
                <li>• Keep your CVs updated with latest achievements</li>
                <li>• Archive old versions to maintain organization</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}