import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const notifications = [
  { id: "email", label: "Email Notifications", enabled: true },
  { id: "sms", label: "SMS Alerts", enabled: false },
  { id: "push", label: "Push Notifications", enabled: true },
  { id: "urgent", label: "Urgent Cases Only", enabled: true },
]

export default function NotificationSettings() {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-base">Notifications</CardTitle>
        <CardDescription>Manage alert preferences</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {notifications.map((notif) => (
          <label
            key={notif.id}
            className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <input
              type="checkbox"
              defaultChecked={notif.enabled}
              className="w-4 h-4 rounded border-border cursor-pointer"
            />
            <span className="text-sm font-medium">{notif.label}</span>
          </label>
        ))}
      </CardContent>
    </Card>
  )
}
