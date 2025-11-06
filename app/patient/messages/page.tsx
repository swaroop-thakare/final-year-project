"use client"

import { useState } from "react"
import PatientLayout from "@/components/layout/patient-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Send, Search, Stethoscope } from "lucide-react"

export default function PatientMessagesPage() {
  const [selectedChat, setSelectedChat] = useState(0)

  const chats = [
    {
      id: 0,
      name: "Dr. Sarah Johnson",
      role: "Cardiologist",
      lastMsg: "Your test results look good!",
      unread: 0,
      avatar: "SJ",
      online: true,
    },
    {
      id: 1,
      name: "Nurse Lisa",
      role: "Care Coordinator",
      lastMsg: "Reminder: Take your medication",
      unread: 2,
      avatar: "NL",
      online: false,
    },
    {
      id: 2,
      name: "Pharmacy",
      role: "Hospital Pharmacy",
      lastMsg: "Your prescription is ready",
      unread: 0,
      avatar: "PH",
      online: false,
    },
    {
      id: 3,
      name: "Lab Team",
      role: "Laboratory",
      lastMsg: "Lab results are available",
      unread: 1,
      avatar: "LB",
      online: false,
    },
  ]

  const messages = [
    { sender: "Dr. Sarah Johnson", text: "Hello! How are you feeling today?", time: "9:30 AM", isMe: false },
    {
      sender: "You",
      text: "I'm doing well, thank you! I had a question about my medication.",
      time: "9:35 AM",
      isMe: true,
    },
    {
      sender: "Dr. Sarah Johnson",
      text: "Of course! What would you like to know?",
      time: "9:40 AM",
      isMe: false,
    },
    {
      sender: "You",
      text: "Should I take my aspirin with or without food?",
      time: "9:42 AM",
      isMe: true,
    },
    {
      sender: "Dr. Sarah Johnson",
      text: "You can take it with or without food, but taking it with food may help reduce stomach upset.",
      time: "9:45 AM",
      isMe: false,
    },
  ]

  return (
    <PatientLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Messages</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
          {/* Chat List */}
          <div className="border border-border rounded-lg overflow-hidden flex flex-col">
            <div className="p-3 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search messages..." className="pl-10 h-9" />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {chats.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => setSelectedChat(chat.id)}
                  className={`p-3 border-b border-border cursor-pointer transition-colors ${
                    selectedChat === chat.id ? "bg-teal-50" : "hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <div className="relative">
                      <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {chat.avatar}
                      </div>
                      {chat.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-sm">{chat.name}</p>
                        {chat.unread > 0 && <Badge variant="destructive" className="text-xs">{chat.unread}</Badge>}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{chat.lastMsg}</p>
                      <p className="text-xs text-muted-foreground mt-1">{chat.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat View */}
          <div className="lg:col-span-2 border border-border rounded-lg flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white text-sm font-semibold">
                  {chats[selectedChat].avatar}
                </div>
                <div>
                  <p className="font-semibold">{chats[selectedChat].name}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Stethoscope className="w-3 h-3" />
                    {chats[selectedChat].role}
                    {chats[selectedChat].online && (
                      <span className="text-green-600 ml-2">• Online</span>
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.isMe ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-xs px-3 py-2 rounded-lg ${
                      msg.isMe ? "bg-teal-600 text-white" : "bg-gray-100"
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Input placeholder="Type your message..." />
                <Button size="icon" className="bg-teal-600 hover:bg-teal-700 text-white">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PatientLayout>
  )
}

