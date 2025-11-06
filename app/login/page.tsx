"use client"

import { useState } from "react"
import LoginForm from "@/components/auth/login-form"
import RoleSelection from "@/components/auth/role-selection"

export default function LoginPage() {
  const [step, setStep] = useState<"login" | "role">("login")
  const [userData, setUserData] = useState<{ email: string; name: string } | null>(null)

  const handleLoginSuccess = (email: string, name: string) => {
    setUserData({ email, name })
    setStep("role")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {step === "login" ? (
          <LoginForm onLoginSuccess={handleLoginSuccess} />
        ) : (
          <RoleSelection userName={userData?.name || ""} />
        )}
      </div>
    </div>
  )
}
