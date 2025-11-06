import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AppointmentsCalendar() {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  const dates = Array.from({ length: 35 }, (_, i) => i - 4)
  const today = 6

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-base">November 2024</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-1 mb-2">
          {days.map((day) => (
            <div key={day} className="text-center text-xs font-semibold text-muted-foreground py-2">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {dates.map((date, i) => {
            const isToday = i === today
            const isCurrentMonth = date > 0 && date <= 30
            return (
              <button
                key={i}
                className={`p-2 text-xs rounded-lg transition-colors ${
                  isToday
                    ? "bg-primary text-primary-foreground font-bold"
                    : isCurrentMonth
                      ? "hover:bg-muted"
                      : "text-muted-foreground"
                } ${!isCurrentMonth && "opacity-50"}`}
              >
                {isCurrentMonth ? date : ""}
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
