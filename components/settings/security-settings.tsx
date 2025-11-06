import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function SecuritySettings() {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>Security</CardTitle>
        <CardDescription>Manage your password and security settings</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Current Password</label>
          <Input type="password" placeholder="••••••••" className="bg-input border-border" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">New Password</label>
          <Input type="password" placeholder="••••••••" className="bg-input border-border" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Confirm Password</label>
          <Input type="password" placeholder="••••••••" className="bg-input border-border" />
        </div>

        <Button className="bg-primary hover:bg-primary/90">Update Password</Button>

        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-sm">Two-Factor Authentication</p>
              <p className="text-xs text-muted-foreground">Add an extra layer of security</p>
            </div>
            <Button variant="outline">Enable</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
