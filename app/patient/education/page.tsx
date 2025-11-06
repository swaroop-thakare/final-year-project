"use client"

import PatientLayout from "@/components/layout/patient-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, BookOpen, Clock, Star } from "lucide-react"

export default function PatientEducationPage() {
  const courses = [
    {
      id: 1,
      title: "Understanding Blood Thinners",
      category: "Medication Safety",
      duration: "3 min",
      rating: 4.8,
      completed: true,
      thumbnail: "💊",
    },
    {
      id: 2,
      title: "How to Take Aspirin Safely",
      category: "Medication Safety",
      duration: "2 min",
      rating: 4.9,
      completed: true,
      thumbnail: "💊",
    },
    {
      id: 3,
      title: "Heart-Healthy Eating",
      category: "Nutrition",
      duration: "7 min",
      rating: 4.7,
      completed: false,
      thumbnail: "🥗",
    },
    {
      id: 4,
      title: "Managing Diabetes at Home",
      category: "Chronic Care",
      duration: "10 min",
      rating: 4.6,
      completed: false,
      thumbnail: "📊",
    },
    {
      id: 5,
      title: "Exercise for Heart Health",
      category: "Fitness",
      duration: "5 min",
      rating: 4.8,
      completed: false,
      thumbnail: "🏃",
    },
    {
      id: 6,
      title: "Understanding Your Lab Results",
      category: "Health Literacy",
      duration: "8 min",
      rating: 4.9,
      completed: false,
      thumbnail: "🩺",
    },
  ]

  const articles = [
    {
      id: 1,
      title: "10 Tips for Better Medication Adherence",
      category: "Medication",
      readTime: "5 min read",
    },
    {
      id: 2,
      title: "Understanding Your Blood Pressure Numbers",
      category: "Cardiology",
      readTime: "7 min read",
    },
    {
      id: 3,
      title: "When to Call Your Doctor",
      category: "General Health",
      readTime: "4 min read",
    },
  ]

  return (
    <PatientLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Health Education</h1>
          <p className="text-muted-foreground mt-1">Learn about your health and medications</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold">6</p>
              <p className="text-sm text-muted-foreground">Available Courses</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold">2</p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold">33%</p>
              <p className="text-sm text-muted-foreground">Progress</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold">4.8</p>
              <p className="text-sm text-muted-foreground">Avg Rating</p>
            </CardContent>
          </Card>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Video Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-4xl">{course.thumbnail}</div>
                    {course.completed && <Badge variant="outline">Completed</Badge>}
                  </div>
                  <CardTitle className="text-lg">{course.title}</CardTitle>
                  <p className="text-xs text-muted-foreground">{course.category}</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      {course.rating}
                    </div>
                  </div>
                  <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white" size="sm">
                    <Play className="w-3 h-3 mr-1" />
                    {course.completed ? "Review" : "Start"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Health Articles</h2>
          <div className="space-y-3">
            {articles.map((article) => (
              <Card key={article.id} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="w-4 h-4 text-teal-600" />
                        <Badge variant="outline" className="text-xs">
                          {article.category}
                        </Badge>
                      </div>
                      <h3 className="font-semibold mb-1">{article.title}</h3>
                      <p className="text-sm text-muted-foreground">{article.readTime}</p>
                    </div>
                    <Button variant="ghost" size="sm">
                      Read
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </PatientLayout>
  )
}

