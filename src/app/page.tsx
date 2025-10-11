import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GraduationCap, Users, Target, BookOpen } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Advisa</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link href="/auth/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Organize Your PhD Funding Journey
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Stop juggling spreadsheets and email threads. Advisa helps you track universities, 
            professors, applications, and funding opportunities all in one place.
          </p>
          <div className="flex gap-4 justify-center mb-16">
            <Link href="/auth/signup">
              <Button size="lg" className="px-8">
                Start Your Journey
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="outline" size="lg" className="px-8">
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="text-center p-6 rounded-lg bg-white shadow-sm border">
            <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3">Professor Tracking</h3>
            <p className="text-gray-600">
              Keep track of professors, their research interests, and funding opportunities. 
              Never lose track of potential supervisors again.
            </p>
          </div>
          <div className="text-center p-6 rounded-lg bg-white shadow-sm border">
            <Target className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3">Application Management</h3>
            <p className="text-gray-600">
              Organize your CVs, SOPs, and email communications. Track application 
              statuses and follow-ups in one centralized dashboard.
            </p>
          </div>
          <div className="text-center p-6 rounded-lg bg-white shadow-sm border">
            <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3">Journey Sharing</h3>
            <p className="text-gray-600">
              Share your PhD journey experiences through our blog system. 
              Help others learn from your successes and challenges.
            </p>
          </div>
        </div>

        {/* How it Works */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">How It Works</h3>
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-3">1</div>
              <p className="font-medium">Create Account</p>
              <p className="text-sm text-gray-600 mt-1">Sign up and get verified</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-3">2</div>
              <p className="font-medium">Add Opportunities</p>
              <p className="text-sm text-gray-600 mt-1">Track professors and programs</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-3">3</div>
              <p className="font-medium">Manage Applications</p>
              <p className="text-sm text-gray-600 mt-1">Upload CVs, SOPs, and emails</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-3">4</div>
              <p className="font-medium">Track Progress</p>
              <p className="text-sm text-gray-600 mt-1">Monitor responses and outcomes</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <GraduationCap className="h-6 w-6" />
            <span className="text-xl font-bold">Advisa</span>
          </div>
          <p className="text-gray-400">
            Empowering students to achieve their PhD funding dreams
          </p>
        </div>
      </footer>
    </div>
  );
}
