"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Upload, X, FileText, Eye } from "lucide-react"

interface CVFormData {
  opportunityId: string
  file: File | null
  fileName: string
}

interface CVFormProps {
  onSubmit: (data: CVFormData) => void
  availableOpportunities: Array<{
    id: string
    professorName: string
    university: string
  }>
}

export function CVForm({ onSubmit, availableOpportunities }: CVFormProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState<CVFormData>({
    opportunityId: "",
    file: null,
    fileName: ""
  })
  const [dragActive, setDragActive] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const handleFileChange = (file: File | null) => {
    if (file) {
      setFormData(prev => ({
        ...prev,
        file,
        fileName: file.name
      }))
      
      // Create preview URL for PDF
      if (file.type === 'application/pdf') {
        const url = URL.createObjectURL(file)
        setPreviewUrl(url)
      }
    } else {
      setFormData(prev => ({
        ...prev,
        file: null,
        fileName: ""
      }))
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
        setPreviewUrl(null)
      }
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      if (file.type === 'application/pdf') {
        handleFileChange(file)
      }
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.opportunityId && formData.file) {
      onSubmit(formData)
      setIsOpen(false)
      setFormData({ opportunityId: "", file: null, fileName: "" })
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
        setPreviewUrl(null)
      }
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <Upload className="h-4 w-4 mr-2" />
          Add CV
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Upload CV</DialogTitle>
          <DialogDescription>
            Upload a tailored CV for a specific opportunity
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="opportunity">Select Opportunity</Label>
            <Select value={formData.opportunityId} onValueChange={(value) => 
              setFormData(prev => ({ ...prev, opportunityId: value }))
            }>
              <SelectTrigger>
                <SelectValue placeholder="Choose an opportunity without CV" />
              </SelectTrigger>
              <SelectContent>
                {availableOpportunities.map((opportunity) => (
                  <SelectItem key={opportunity.id} value={opportunity.id}>
                    {opportunity.professorName} - {opportunity.university}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Upload CV (PDF only)</Label>
            <div
              className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                dragActive 
                  ? 'border-blue-400 bg-blue-50' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              {formData.file ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-2">
                    <FileText className="h-8 w-8 text-red-500" />
                    <div>
                      <p className="font-medium">{formData.fileName}</p>
                      <p className="text-sm text-gray-500">
                        {(formData.file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleFileChange(null)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  {previewUrl && (
                    <div className="border rounded-lg overflow-hidden">
                      <div className="bg-gray-50 p-2 flex items-center gap-2">
                        <Eye className="h-4 w-4" />
                        <span className="text-sm font-medium">Preview</span>
                      </div>
                      <iframe
                        src={previewUrl}
                        className="w-full h-64"
                        title="CV Preview"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600 mb-2">
                    Drag and drop your CV here, or{" "}
                    <label className="text-blue-600 hover:text-blue-500 cursor-pointer">
                      browse files
                      <input
                        type="file"
                        className="hidden"
                        accept=".pdf"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (file) handleFileChange(file)
                        }}
                      />
                    </label>
                  </p>
                  <p className="text-xs text-gray-500">PDF files only, max 10MB</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!formData.opportunityId || !formData.file}>
              Upload CV
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}