import { ForgotPasswordForm } from "@/components/auth/forgot-password-form"

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-100 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Advisa</h1>
          <p className="text-gray-600">Your PhD Funding Journey Organizer</p>
        </div>
        <ForgotPasswordForm />
      </div>
    </div>
  )
}