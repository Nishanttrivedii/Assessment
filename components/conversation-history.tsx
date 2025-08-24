"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Search, MessageSquare, Calendar, Trash2, Download, Star } from "lucide-react"

interface Conversation {
  id: string
  title: string
  preview: string
  timestamp: Date
  messageCount: number
  model: string
  starred: boolean
  tags: string[]
}

const conversations: Conversation[] = [
  {
    id: "1",
    title: "React Component Optimization",
    preview: "How can I optimize this React component for better performance...",
    timestamp: new Date("2024-01-15T10:30:00"),
    messageCount: 12,
    model: "GPT-4",
    starred: true,
    tags: ["React", "Performance", "Development"],
  },
  {
    id: "2",
    title: "Marketing Strategy Discussion",
    preview: "I need help developing a marketing strategy for my new product...",
    timestamp: new Date("2024-01-14T15:45:00"),
    messageCount: 8,
    model: "Claude 3",
    starred: false,
    tags: ["Marketing", "Strategy", "Business"],
  },
  {
    id: "3",
    title: "Python Data Analysis",
    preview: "Can you help me analyze this dataset using pandas...",
    timestamp: new Date("2024-01-13T09:15:00"),
    messageCount: 15,
    model: "GPT-4",
    starred: true,
    tags: ["Python", "Data Analysis", "Pandas"],
  },
  {
    id: "4",
    title: "Creative Writing Assistance",
    preview: "I'm working on a short story and need help with character development...",
    timestamp: new Date("2024-01-12T14:20:00"),
    messageCount: 6,
    model: "GPT-3.5 Turbo",
    starred: false,
    tags: ["Writing", "Creative", "Fiction"],
  },
  {
    id: "5",
    title: "Database Design Review",
    preview: "Please review my database schema for an e-commerce application...",
    timestamp: new Date("2024-01-11T11:00:00"),
    messageCount: 10,
    model: "Claude 3",
    starred: false,
    tags: ["Database", "SQL", "Architecture"],
  },
]

export function ConversationHistory() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null)
  const [filter, setFilter] = useState<"all" | "starred">("all")

  const filteredConversations = conversations.filter((conv) => {
    const matchesSearch =
      conv.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.preview.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesFilter = filter === "all" || (filter === "starred" && conv.starred)
    return matchesSearch && matchesFilter
  })

  const formatDate = (date: Date) => {
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 24) {
      return `${diffInHours}h ago`
    } else if (diffInHours < 168) {
      return `${Math.floor(diffInHours / 24)}d ago`
    } else {
      return date.toLocaleDateString()
    }
  }

  const toggleStar = (id: string) => {
    // In a real app, this would update the backend
    console.log("Toggle star for conversation:", id)
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Conversation History</h2>
          <p className="text-muted-foreground">Browse and manage your past conversations</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search conversations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")}>
            All
          </Button>
          <Button variant={filter === "starred" ? "default" : "outline"} size="sm" onClick={() => setFilter("starred")}>
            <Star className="h-3 w-3 mr-1" />
            Starred
          </Button>
        </div>
      </div>

      {/* Conversations List */}
      <div className="space-y-3">
        {filteredConversations.map((conversation) => (
          <Card key={conversation.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-medium truncate">{conversation.title}</h3>
                    {conversation.starred && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                  </div>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{conversation.preview}</p>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(conversation.timestamp)}
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="h-3 w-3" />
                      {conversation.messageCount} messages
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {conversation.model}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {conversation.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  <Button size="sm" variant="outline" onClick={() => toggleStar(conversation.id)}>
                    <Star className={`h-3 w-3 ${conversation.starred ? "text-yellow-500 fill-current" : ""}`} />
                  </Button>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[80vh]">
                      <DialogHeader>
                        <DialogTitle>{conversation.title}</DialogTitle>
                        <DialogDescription>
                          {formatDate(conversation.timestamp)} • {conversation.messageCount} messages •{" "}
                          {conversation.model}
                        </DialogDescription>
                      </DialogHeader>
                      <ScrollArea className="h-[60vh] pr-4">
                        <div className="space-y-4">
                          <div className="p-3 bg-muted rounded-lg">
                            <p className="text-sm">
                              This is a preview of the conversation. In a real implementation, this would show the
                              actual message history with proper formatting and interactive elements.
                            </p>
                          </div>
                          <div className="p-3 bg-card rounded-lg">
                            <p className="text-sm">
                              The conversation would continue here with all messages, timestamps, and the ability to
                              continue the conversation.
                            </p>
                          </div>
                        </div>
                      </ScrollArea>
                    </DialogContent>
                  </Dialog>

                  <Button size="sm" variant="outline">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredConversations.length === 0 && (
        <div className="text-center py-12">
          <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No conversations found</h3>
          <p className="text-muted-foreground">
            {searchTerm ? "Try adjusting your search terms" : "Start a new conversation to see it here"}
          </p>
        </div>
      )}
    </div>
  )
}
