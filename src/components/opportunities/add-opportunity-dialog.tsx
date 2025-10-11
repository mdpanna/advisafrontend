"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, User, Building, Globe, Link as LinkIcon, Mail, Calendar, BookOpen, GraduationCap, DollarSign } from "lucide-react"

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
}

export function AddOpportunityDialog() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    professorName: "",
    universityName: "",
    country: "",
    profileUrl: "",
    email: "",
    researchInterests: "",
    nextSemester: "",
    researchLab: "",
    admissionCriteria: "",
    scholarships: ""
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setIsOpen(false)
      // Reset form
      setFormData({
        professorName: "",
        universityName: "",
        country: "",
        profileUrl: "",
        email: "",
        researchInterests: "",
        nextSemester: "",
        researchLab: "",
        admissionCriteria: "",
        scholarships: ""
      })
      // Trigger parent component refresh
      window.location.reload()
    }, 1500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add New Opportunity
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Funding Opportunity</DialogTitle>
          <DialogDescription>
            Fill in the details about the professor and funding opportunity you want to track.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="professorName">Professor Name *</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="professorName"
                  name="professorName"
                  placeholder="Dr. John Smith"
                  value={formData.professorName}
                  onChange={handleChange}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="universityName">University Name *</Label>
              <div className="relative">
                <Building className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="universityName"
                  name="universityName"
                  placeholder="Stanford University"
                  value={formData.universityName}
                  onChange={handleChange}
                  className="pl-10"
                  required
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="country">Country *</Label>
              <div className="relative">
                <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="country"
                  name="country"
                  placeholder="United States"
                  value={formData.country}
                  onChange={handleChange}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Professor Email *</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="professor@university.edu"
                  value={formData.email}
                  onChange={handleChange}
                  className="pl-10"
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="profileUrl">Professor Profile URL</Label>
            <div className="relative">
              <LinkIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="profileUrl"
                name="profileUrl"
                type="url"
                placeholder="https://university.edu/faculty/professor"
                value={formData.profileUrl}
                onChange={handleChange}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="researchInterests">Research Interests *</Label>
            <Textarea
              id="researchInterests"
              name="researchInterests"
              placeholder="Machine Learning, Computer Vision, Natural Language Processing..."
              value={formData.researchInterests}
              onChange={handleChange}
              rows={3}
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nextSemester">Next Semester (DD-MM-YYYY)</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="nextSemester"
                  name="nextSemester"
                  placeholder="01-09-2024"
                  value={formData.nextSemester}
                  onChange={handleChange}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="researchLab">Research Lab</Label>
              <div className="relative">
                <BookOpen className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="researchLab"
                  name="researchLab"
                  placeholder="AI Research Lab"
                  value={formData.researchLab}
                  onChange={handleChange}
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="admissionCriteria">PhD/Master&apos;s Admission Criteria</Label>
            <Textarea
              id="admissionCriteria"
              name="admissionCriteria"
              placeholder="GPA requirements, test scores, publications..."
              value={formData.admissionCriteria}
              onChange={handleChange}
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="scholarships">Available Scholarships</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Textarea
                id="scholarships"
                name="scholarships"
                placeholder="Research assistantship, teaching assistantship, fellowships..."
                value={formData.scholarships}
                onChange={handleChange}
                className="pl-10"
                rows={2}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Adding..." : "Add Opportunity"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}