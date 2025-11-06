"use client"

import { useState } from "react"
import NurseLayout from "@/components/layout/nurse-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Send, Search, Stethoscope, Bell, CheckCircle2, Phone } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Mock data - frontend only
const chats = [
  {
    id: 0,
    name: "Dr. Sarah Johnson",
    role: "Cardiologist",
    lastMsg: "Patient vitals look stable, continue monitoring",
    unread: 0,
    avatar: "SJ",
    online: true,
    lastSeen: "Online",
  },
  {
    id: 1,
    name: "Nurse Manager",
    role: "Nursing Supervisor",
    lastMsg: "Shift handover notes updated",
    unread: 2,
    avatar: "NM",
    online: false,
    lastSeen: "15 min ago",
  },
  {
    id: 2,
    name: "Pharmacy",
    role: "Hospital Pharmacy",
    lastMsg: "Medication order ready for pickup",
    unread: 0,
    avatar: "PH",
    online: true,
    lastSeen: "Online",
  },
  {
    id: 3,
    name: "Lab Team",
    role: "Laboratory",
    lastMsg: "Lab results for Patient #301 are ready",
    unread: 1,
    avatar: "LB",
    online: false,
    lastSeen: "1 hour ago",
  },
  {
    id: 4,
    name: "Dr. Michael Chen",
    role: "Emergency Medicine",
    lastMsg: "Can you check on Room 102?",
    unread: 0,
    avatar: "MC",
    online: true,
    lastSeen: "Online",
  },
]

const messages = [
  {
    sender: "Dr. Sarah Johnson",
    text: "Hi, can you check on Patient #300's vitals? I want to make sure everything is stable.",
    time: "10:30 AM",
    isMe: false,
  },
  {
    sender: "You",
    text: "Sure! I just checked. Vitals are stable: BP 120/80, HR 78, Temp 36.8°C, SpO2 98%.",
    time: "10:35 AM",
    isMe: true,
  },
  {
    sender: "Dr. Sarah Johnson",
    text: "Perfect, thank you! Patient vitals look stable, continue monitoring.",
    time: "10:40 AM",
    isMe: false,
  },
  {
    sender: "You",
    text: "Will do. I'll check again at 11:30 AM as scheduled.",
    time: "10:42 AM",
    isMe: true,
  },
]

export default function NurseMessagingPage() {
  const [selectedChat, setSelectedChat] = useState(0)
  const totalUnread = chats.reduce((sum, chat) => sum + chat.unread, 0)

  return (
    <NurseLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Messaging</h1>
            <p className="text-muted-foreground mt-1">Communicate with doctors and staff</p>
          </div>
          {totalUnread > 0 && (
            <Badge variant="destructive" className="text-sm px-3 py-1">
              <Bell className="w-3 h-3 mr-1" />
              {totalUnread} unread
            </Badge>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">💬</span>
              </div>
              <p className="text-3xl font-bold">{chats.length}</p>
              <p className="text-sm text-muted-foreground">Active Conversations</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Bell className="w-5 h-5 text-orange-600" />
                <span className="text-2xl">🔔</span>
              </div>
              <p className="text-3xl font-bold text-orange-600">{totalUnread}</p>
              <p className="text-sm text-muted-foreground">Unread Messages</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-2xl">✅</span>
              </div>
              <p className="text-3xl font-bold text-green-600">
                {chats.filter((c) => c.online).length}
              </p>
              <p className="text-sm text-muted-foreground">Online Now</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
          {/* Chat List */}
          <Card className="bg-white shadow-sm overflow-hidden flex flex-col">
            <CardHeader className="pb-3">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search conversations..." className="pl-10 h-9 bg-gray-50" />
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-0">
              {chats.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => setSelectedChat(chat.id)}
                  className={`p-3 border-b border-gray-100 cursor-pointer transition-colors ${
                    selectedChat === chat.id ? "bg-blue-50" : "hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <div className="relative">
                      <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {chat.avatar}
                      </div>
                      {chat.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-sm">{chat.name}</p>
                        {chat.unread > 0 && (
                          <Badge variant="destructive" className="text-xs h-5 w-5 flex items-center justify-center p-0">
                            {chat.unread}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{chat.lastMsg}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Stethoscope className="w-3 h-3 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">{chat.role}</p>
                        <span className="text-xs text-muted-foreground">•</span>
                        <p className="text-xs text-muted-foreground">{chat.lastSeen}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Chat View */}
          <Card className="lg:col-span-2 bg-white shadow-sm flex flex-col">
            {/* Header */}
            <CardHeader className="border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {chats[selectedChat].avatar}
                    </div>
                    {chats[selectedChat].online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <div>
                    <p className="font-semibold">{chats[selectedChat].name}</p>
                    <div className="flex items-center gap-2">
                      <Stethoscope className="w-3 h-3 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">{chats[selectedChat].role}</p>
                      {chats[selectedChat].online && (
                        <span className="text-xs text-green-600">• Online</span>
                      )}
                    </div>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="gap-1">
                  <Phone className="w-3 h-3" />
                  Call
                </Button>
              </div>
            </CardHeader>

            {/* Messages */}
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.isMe ? "justify-end" : "justify-start"}`}>
                  <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                      msg.isMe
                        ? "bg-teal-600 text-white rounded-br-none"
                        : "bg-gray-100 text-gray-900 rounded-bl-none"
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.isMe ? "text-white/70" : "text-gray-500"}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>

            {/* Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex gap-2">
                <Input placeholder="Type your message..." className="bg-gray-50" />
                <Button size="icon" className="bg-teal-600 hover:bg-teal-700 text-white">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </NurseLayout>
  )
}

