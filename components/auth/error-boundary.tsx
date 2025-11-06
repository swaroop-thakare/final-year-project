"use client"

import { useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface ErrorBoundaryProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorBoundary({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6 space-y-4">
          <div className="text-center">
            <p className="text-lg font-semibold">Something went wrong</p>
            <p className="text-sm text-muted-foreground mt-2">{error.message}</p>
          </div>
          <Button onClick={() => reset()} className="w-full">
            Try again
          </Button>
          <Button variant="outline" className="w-full bg-transparent" onClick={() => (window.location.href = "/login")}>
            Return to Login
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
