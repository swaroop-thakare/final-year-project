export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 text-foreground">Smart Hospital Platform</h1>
        <p className="text-lg text-muted-foreground mb-8">AI-Powered Healthcare Management</p>
        <a
          href="/login"
          className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90"
        >
          Go to Login
        </a>
      </div>
    </div>
  )
}
