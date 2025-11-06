"use client"

import DoctorLayout from "@/components/layout/doctor-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Play, Clock, Star, Download, Award, TrendingUp } from "lucide-react"
import { Progress } from "@/components/ui/progress"

// Mock data - frontend only
const courses = [
  {
    id: 1,
    title: "Stroke Management Protocol",
    category: "Clinical",
    duration: "45 min",
    level: "Advanced",
    enrolled: true,
    progress: 75,
    rating: 4.8,
    students: 234,
  },
  {
    id: 2,
    title: "AI Diagnosis Interpretation",
    category: "AI/ML",
    duration: "60 min",
    level: "Intermediate",
    enrolled: false,
    progress: 0,
    rating: 4.9,
    students: 189,
  },
  {
    id: 3,
    title: "Emergency Response Procedures",
    category: "Clinical",
    duration: "30 min",
    level: "Beginner",
    enrolled: true,
    progress: 100,
    rating: 4.7,
    students: 456,
  },
  {
    id: 4,
    title: "Patient Communication Skills",
    category: "Soft Skills",
    duration: "50 min",
    level: "Intermediate",
    enrolled: false,
    progress: 0,
    rating: 4.6,
    students: 312,
  },
  {
    id: 5,
    title: "Advanced Cardiac Life Support",
    category: "Clinical",
    duration: "90 min",
    level: "Advanced",
    enrolled: true,
    progress: 45,
    rating: 4.9,
    students: 178,
  },
  {
    id: 6,
    title: "Medical Ethics & Decision Making",
    category: "Ethics",
    duration: "40 min",
    level: "Intermediate",
    enrolled: false,
    progress: 0,
    rating: 4.8,
    students: 267,
  },
]

const resources = [
  {
    id: 1,
    title: "Latest Stroke Guidelines 2024",
    type: "PDF",
    downloads: 234,
    size: "2.4 MB",
    category: "Guidelines",
  },
  {
    id: 2,
    title: "AI Model Accuracy White Paper",
    type: "Research",
    downloads: 156,
    size: "1.8 MB",
    category: "Research",
  },
  {
    id: 3,
    title: "Clinical Decision Trees",
    type: "Interactive",
    downloads: 89,
    size: "3.2 MB",
    category: "Tools",
  },
  {
    id: 4,
    title: "Emergency Protocols Handbook",
    type: "PDF",
    downloads: 312,
    size: "4.1 MB",
    category: "Guidelines",
  },
]

const certificates = [
  { id: 1, title: "Stroke Management Certification", date: "Oct 2024", status: "Completed" },
  { id: 2, title: "Emergency Response Certification", date: "Sep 2024", status: "Completed" },
  { id: 3, title: "AI Diagnosis Specialist", date: "In Progress", status: "Progress" },
]

export default function DoctorLearningPage() {
  const enrolledCount = courses.filter((c) => c.enrolled).length
  const completedCount = courses.filter((c) => c.enrolled && c.progress === 100).length
  const totalHours = 45
  const completionRate = Math.round((completedCount / enrolledCount) * 100) || 0

  return (
    <DoctorLayout>
      <div className="space-y-6 px-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Learning Center</h1>
            <p className="text-muted-foreground mt-1">Continue your professional development</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 gap-2">
            <BookOpen className="w-4 h-4" />
            Browse All Courses
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                <span className="text-2xl">📚</span>
              </div>
              <p className="text-3xl font-bold">{enrolledCount}</p>
              <p className="text-sm text-muted-foreground">Enrolled</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Clock className="w-5 h-5 text-purple-600" />
                <span className="text-2xl">⏰</span>
              </div>
              <p className="text-3xl font-bold">{totalHours}h</p>
              <p className="text-sm text-muted-foreground">Learning Time</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Award className="w-5 h-5 text-yellow-600" />
                <span className="text-2xl">🏆</span>
              </div>
              <p className="text-3xl font-bold">{certificates.length}</p>
              <p className="text-sm text-muted-foreground">Certificates</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span className="text-2xl">📈</span>
              </div>
              <p className="text-3xl font-bold">{completionRate}%</p>
              <p className="text-sm text-muted-foreground">Completion Rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Certificates */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>My Certificates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Award className="w-8 h-8 text-yellow-600" />
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{cert.title}</p>
                      <p className="text-xs text-muted-foreground">{cert.date}</p>
                    </div>
                  </div>
                  <Badge variant={cert.status === "Completed" ? "default" : "secondary"} className="text-xs">
                    {cert.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Featured Courses */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Recommended Courses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <Badge
                      variant={course.level === "Advanced" ? "destructive" : "secondary"}
                      className="text-xs"
                    >
                      {course.level}
                    </Badge>
                    {course.enrolled && (
                      <Badge variant="outline" className="text-xs">
                        Enrolled
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-semibold mb-1">{course.title}</h3>
                  <p className="text-xs text-muted-foreground mb-3">{course.category}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {course.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> {course.rating}
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-3 h-3" /> {course.students}
                    </div>
                  </div>
                  {course.enrolled && course.progress < 100 && (
                    <div className="mb-3">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>
                  )}
                  <Button size="sm" className="w-full">
                    <Play className="w-3 h-3 mr-1" /> {course.enrolled ? (course.progress === 100 ? "Review" : "Resume") : "Enroll"}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Resources */}
        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Clinical Resources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {resources.map((resource) => (
                <div
                  key={resource.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{resource.title}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                        <Badge variant="outline" className="text-xs">
                          {resource.category}
                        </Badge>
                        <span>•</span>
                        <span>{resource.type}</span>
                        <span>•</span>
                        <span>{resource.downloads} downloads</span>
                        <span>•</span>
                        <span>{resource.size}</span>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="gap-1">
                    <Download className="w-3 h-3" />
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DoctorLayout>
  )
}
