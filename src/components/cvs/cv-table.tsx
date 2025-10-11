"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FileText, Download, Edit, Trash2, Eye, Calendar } from "lucide-react"
import { format } from "date-fns"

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

interface CVTableProps {
  cvs: CV[]
  onEdit: (cv: CV) => void
  onDelete: (cvIds: string[]) => void
  onView: (cv: CV) => void
  onDownload: (cv: CV) => void
}

export function CVTable({ cvs, onEdit, onDelete, onView, onDownload }: CVTableProps) {
  const [selectedCVs, setSelectedCVs] = useState<string[]>([])
  const [viewingCV, setViewingCV] = useState<CV | null>(null)

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedCVs(cvs.map(cv => cv.id))
    } else {
      setSelectedCVs([])
    }
  }

  const handleSelectCV = (cvId: string, checked: boolean) => {
    if (checked) {
      setSelectedCVs(prev => [...prev, cvId])
    } else {
      setSelectedCVs(prev => prev.filter(id => id !== cvId))
    }
  }

  const handleBulkDelete = () => {
    if (selectedCVs.length > 0) {
      onDelete(selectedCVs)
      setSelectedCVs([])
    }
  }

  const formatFileSize = (bytes: number) => {
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
  }

  return (
    <div className="space-y-4">
      {/* Bulk Actions */}
      {selectedCVs.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-700">
              {selectedCVs.length} CV{selectedCVs.length > 1 ? 's' : ''} selected
            </span>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleBulkDelete}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Selected
            </Button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedCVs.length === cvs.length && cvs.length > 0}
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead>CV Details</TableHead>
              <TableHead>Opportunity</TableHead>
              <TableHead>Upload Date</TableHead>
              <TableHead>File Size</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cvs.map((cv) => (
              <TableRow 
                key={cv.id}
                className="cursor-pointer hover:bg-gray-50"
                onClick={(e) => {
                  // Don't trigger row click if clicking on checkbox or action buttons
                  const target = e.target as HTMLElement
                  if (!target.closest('input') && !target.closest('button')) {
                    setViewingCV(cv)
                  }
                }}
              >
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <Checkbox
                    checked={selectedCVs.includes(cv.id)}
                    onCheckedChange={(checked) => 
                      handleSelectCV(cv.id, checked as boolean)
                    }
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <FileText className="h-8 w-8 text-red-500" />
                    <div>
                      <p className="font-medium">{cv.fileName}</p>
                      <p className="text-sm text-gray-500">PDF Document</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{cv.professorName}</p>
                    <p className="text-sm text-gray-500">{cv.university}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    {format(cv.uploadDate, 'MMM dd, yyyy')}
                  </div>
                </TableCell>
                <TableCell>{formatFileSize(cv.fileSize)}</TableCell>
                <TableCell>
                  <Badge 
                    variant={cv.status === 'active' ? 'default' : 'secondary'}
                  >
                    {cv.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onView(cv)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDownload(cv)}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(cv)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete([cv.id])}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {cvs.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No CVs uploaded</h3>
            <p className="text-gray-500 mb-4">
              Upload your first CV to get started with your applications
            </p>
          </div>
        )}
      </div>

      {/* View CV Dialog */}
      <Dialog open={!!viewingCV} onOpenChange={() => setViewingCV(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>CV Details</DialogTitle>
            <DialogDescription>
              View and manage CV information
            </DialogDescription>
          </DialogHeader>
          
          {viewingCV && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    {viewingCV.fileName}
                  </CardTitle>
                  <CardDescription>
                    Uploaded for {viewingCV.professorName} at {viewingCV.university}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Upload Date:</span>
                      <p>{format(viewingCV.uploadDate, 'MMMM dd, yyyy')}</p>
                    </div>
                    <div>
                      <span className="font-medium">File Size:</span>
                      <p>{formatFileSize(viewingCV.fileSize)}</p>
                    </div>
                    <div>
                      <span className="font-medium">Status:</span>
                      <div className="mt-1">
                        <Badge variant={viewingCV.status === 'active' ? 'default' : 'secondary'}>
                          {viewingCV.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => onDownload(viewingCV)}>
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" onClick={() => onEdit(viewingCV)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={() => {
                    onDelete([viewingCV.id])
                    setViewingCV(null)
                  }}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}