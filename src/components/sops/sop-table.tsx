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

interface SOPTableProps {
  sops: SOP[]
  onEdit: (sop: SOP) => void
  onDelete: (sopIds: string[]) => void
  onView: (sop: SOP) => void
  onDownload: (sop: SOP) => void
}

export function SOPTable({ sops, onEdit, onDelete, onView, onDownload }: SOPTableProps) {
  const [selectedSOPs, setSelectedSOPs] = useState<string[]>([])
  const [viewingSOP, setViewingSOP] = useState<SOP | null>(null)

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedSOPs(sops.map(sop => sop.id))
    } else {
      setSelectedSOPs([])
    }
  }

  const handleSelectSOP = (sopId: string, checked: boolean) => {
    if (checked) {
      setSelectedSOPs(prev => [...prev, sopId])
    } else {
      setSelectedSOPs(prev => prev.filter(id => id !== sopId))
    }
  }

  const handleBulkDelete = () => {
    if (selectedSOPs.length > 0) {
      onDelete(selectedSOPs)
      setSelectedSOPs([])
    }
  }

  const formatFileSize = (bytes: number) => {
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
  }

  return (
    <div className="space-y-4">
      {/* Bulk Actions */}
      {selectedSOPs.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-700">
              {selectedSOPs.length} SOP{selectedSOPs.length > 1 ? 's' : ''} selected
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
                  checked={selectedSOPs.length === sops.length && sops.length > 0}
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead>SOP Details</TableHead>
              <TableHead>Opportunity</TableHead>
              <TableHead>Upload Date</TableHead>
              <TableHead>File Size</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sops.map((sop) => (
              <TableRow 
                key={sop.id}
                className="cursor-pointer hover:bg-gray-50"
                onClick={(e) => {
                  // Don't trigger row click if clicking on checkbox or action buttons
                  const target = e.target as HTMLElement
                  if (!target.closest('input') && !target.closest('button')) {
                    setViewingSOP(sop)
                  }
                }}
              >
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <Checkbox
                    checked={selectedSOPs.includes(sop.id)}
                    onCheckedChange={(checked) => 
                      handleSelectSOP(sop.id, checked as boolean)
                    }
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <FileText className="h-8 w-8 text-blue-500" />
                    <div>
                      <p className="font-medium">{sop.fileName}</p>
                      <p className="text-sm text-gray-500">Statement of Purpose</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{sop.professorName}</p>
                    <p className="text-sm text-gray-500">{sop.university}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    {format(sop.uploadDate, 'MMM dd, yyyy')}
                  </div>
                </TableCell>
                <TableCell>{formatFileSize(sop.fileSize)}</TableCell>
                <TableCell>
                  <Badge 
                    variant={sop.status === 'active' ? 'default' : 'secondary'}
                  >
                    {sop.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onView(sop)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDownload(sop)}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(sop)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete([sop.id])}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {sops.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No SOPs uploaded</h3>
            <p className="text-gray-500 mb-4">
              Upload your first Statement of Purpose to get started
            </p>
          </div>
        )}
      </div>

      {/* View SOP Dialog */}
      <Dialog open={!!viewingSOP} onOpenChange={() => setViewingSOP(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>SOP Details</DialogTitle>
            <DialogDescription>
              View and manage Statement of Purpose information
            </DialogDescription>
          </DialogHeader>
          
          {viewingSOP && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    {viewingSOP.fileName}
                  </CardTitle>
                  <CardDescription>
                    Uploaded for {viewingSOP.professorName} at {viewingSOP.university}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Upload Date:</span>
                      <p>{format(viewingSOP.uploadDate, 'MMMM dd, yyyy')}</p>
                    </div>
                    <div>
                      <span className="font-medium">File Size:</span>
                      <p>{formatFileSize(viewingSOP.fileSize)}</p>
                    </div>
                    <div>
                      <span className="font-medium">Status:</span>
                      <div className="mt-1">
                        <Badge variant={viewingSOP.status === 'active' ? 'default' : 'secondary'}>
                          {viewingSOP.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => onDownload(viewingSOP)}>
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" onClick={() => onEdit(viewingSOP)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={() => {
                    onDelete([viewingSOP.id])
                    setViewingSOP(null)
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