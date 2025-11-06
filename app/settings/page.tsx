import DashboardLayout from "@/components/layout/dashboard-layout"
import SettingsForm from "@/components/settings/settings-form"
import SecuritySettings from "@/components/settings/security-settings"
import NotificationSettings from "@/components/settings/notification-settings"

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Settings</h1>
          <p className="text-muted-foreground">Manage your profile and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <SettingsForm />
            <SecuritySettings />
          </div>
          <div>
            <NotificationSettings />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
