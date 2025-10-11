"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Camera, Plus, X, Save, User, Mail, MapPin, CreditCard } from "lucide-react"

interface UserProfile {
  name: string
  email: string
  country: string
  nid: string
  avatar: string
  researchInterests: string[]
  bio: string
}

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [newInterest, setNewInterest] = useState("")
  const [profile, setProfile] = useState<UserProfile>({
    name: "John Doe",
    email: "john.doe@gmail.com",
    country: "Bangladesh",
    nid: "1234567890123",
    avatar: "",
    researchInterests: [
      "Machine Learning",
      "Computer Vision",
      "Natural Language Processing",
      "Deep Learning",
      "Artificial Intelligence"
    ],
    bio: "Passionate researcher with 3+ years of experience in machine learning and AI. Currently seeking PhD opportunities in top-tier universities to advance my research in computer vision and deep learning applications."
  })

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setProfile(prev => ({
          ...prev,
          avatar: e.target?.result as string
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddInterest = () => {
    if (newInterest.trim() && !profile.researchInterests.includes(newInterest.trim())) {
      setProfile(prev => ({
        ...prev,
        researchInterests: [...prev.researchInterests, newInterest.trim()]
      }))
      setNewInterest("")
    }
  }

  const handleRemoveInterest = (interest: string) => {
    setProfile(prev => ({
      ...prev,
      researchInterests: prev.researchInterests.filter(item => item !== interest)
    }))
  }

  const handleSave = () => {
    setIsEditing(false)
    // Save profile logic here
    console.log("Saving profile:", profile)
  }

  const handleInputChange = (field: keyof UserProfile, value: string) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Profile Settings</h1>
          <p className="text-gray-600">Manage your personal information and research interests</p>
        </div>
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      {/* Profile Picture & Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>
            Your basic profile information and contact details
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Avatar Section */}
          <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar className="h-24 w-24">
                <AvatarImage src={profile.avatar} />
                <AvatarFallback className="text-lg">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              {isEditing && (
                <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700 transition-colors">
                  <Camera className="h-4 w-4" />
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                </label>
              )}
            </div>
            <div className="flex-1 space-y-2">
              <h2 className="text-xl font-semibold">{profile.name}</h2>
              <p className="text-gray-600">{profile.email}</p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin className="h-4 w-4" />
                {profile.country}
              </div>
            </div>
          </div>

          <Separator />

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  disabled={!isEditing}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  disabled={!isEditing}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="country"
                  value={profile.country}
                  onChange={(e) => handleInputChange('country', e.target.value)}
                  disabled={!isEditing}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="nid">NID Number</Label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="nid"
                  value={profile.nid}
                  disabled={true}
                  className="pl-10 bg-gray-50"
                />
              </div>
              <p className="text-xs text-gray-500">NID cannot be changed after account creation</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={profile.bio}
              onChange={(e) => handleInputChange('bio', e.target.value)}
              disabled={!isEditing}
              placeholder="Tell us about yourself, your background, and your research goals..."
              className="min-h-[100px]"
            />
          </div>
        </CardContent>
      </Card>

      {/* Research Interests */}
      <Card>
        <CardHeader>
          <CardTitle>Research Interests</CardTitle>
          <CardDescription>
            Add keywords that describe your research interests. These help match you with professors.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Current Interests */}
          <div className="flex flex-wrap gap-2">
            {profile.researchInterests.map((interest, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="px-3 py-1 text-sm"
              >
                {interest}
                {isEditing && (
                  <button
                    onClick={() => handleRemoveInterest(interest)}
                    className="ml-2 hover:text-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </Badge>
            ))}
          </div>

          {/* Add New Interest */}
          {isEditing && (
            <div className="flex gap-2">
              <Input
                placeholder="Add research interest..."
                value={newInterest}
                onChange={(e) => setNewInterest(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    handleAddInterest()
                  }
                }}
              />
              <Button onClick={handleAddInterest} size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          )}

          {profile.researchInterests.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <p>No research interests added yet.</p>
              {isEditing && (
                <p className="text-sm">Add some interests to help match you with professors.</p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Account Information */}
      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
          <CardDescription>
            Your account status and important details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label className="text-sm font-medium">Account Status</Label>
              <div className="mt-1">
                <Badge variant="default" className="bg-green-100 text-green-800">
                  Active
                </Badge>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium">Member Since</Label>
              <p className="text-sm text-gray-600 mt-1">January 15, 2024</p>
            </div>
            <div>
              <Label className="text-sm font-medium">Account Type</Label>
              <p className="text-sm text-gray-600 mt-1">Free Plan</p>
            </div>
            <div>
              <Label className="text-sm font-medium">Credits Remaining</Label>
              <p className="text-sm text-gray-600 mt-1">2 CP</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Help Section */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <User className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium text-blue-900 mb-1">Profile Tips</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Keep your research interests specific and relevant</li>
                <li>• Update your bio to reflect your current goals</li>
                <li>• A good profile photo helps build trust with professors</li>
                <li>• Your research interests help our matching algorithm</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}