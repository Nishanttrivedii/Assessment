"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Search, Plus, Edit, Copy, FileText, Code, Lightbulb, MessageSquare } from "lucide-react"

interface PromptTemplate {
  id: string
  title: string
  description: string
  category: string
  prompt: string
  variables: string[]
  icon: React.ReactNode
  usageCount: number
}

const templates: PromptTemplate[] = [
  {
    id: "1",
    title: "Code Review",
    description: "Comprehensive code analysis and improvement suggestions",
    category: "Development",
    prompt:
      "Please review the following code for:\n1. Code quality and best practices\n2. Potential bugs or issues\n3. Performance optimizations\n4. Security considerations\n\nCode:\n{code}\n\nLanguage: {language}",
    variables: ["code", "language"],
    icon: <Code className="h-4 w-4" />,
    usageCount: 45,
  },
  {
    id: "2",
    title: "Creative Writing",
    description: "Generate creative content with specific tone and style",
    category: "Writing",
    prompt:
      "Write a {type} about {topic} in a {tone} tone. The target audience is {audience}. Include the following elements:\n- {element1}\n- {element2}\n- {element3}\n\nLength: approximately {length} words.",
    variables: ["type", "topic", "tone", "audience", "element1", "element2", "element3", "length"],
    icon: <FileText className="h-4 w-4" />,
    usageCount: 32,
  },
  {
    id: "3",
    title: "Problem Solving",
    description: "Structured approach to analyzing and solving problems",
    category: "Analysis",
    prompt:
      "Help me solve this problem using a structured approach:\n\nProblem: {problem}\n\nPlease provide:\n1. Problem analysis and breakdown\n2. Possible solutions with pros/cons\n3. Recommended approach\n4. Implementation steps\n5. Potential challenges and mitigation strategies",
    variables: ["problem"],
    icon: <Lightbulb className="h-4 w-4" />,
    usageCount: 28,
  },
  {
    id: "4",
    title: "Meeting Summary",
    description: "Convert meeting notes into structured summaries",
    category: "Business",
    prompt:
      "Please create a structured summary of this meeting:\n\nMeeting Notes:\n{notes}\n\nFormat the summary with:\n- Key discussion points\n- Decisions made\n- Action items with owners\n- Next steps\n- Follow-up required",
    variables: ["notes"],
    icon: <MessageSquare className="h-4 w-4" />,
    usageCount: 19,
  },
]

const categories = ["All", "Development", "Writing", "Analysis", "Business"]

export function PromptTemplates() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedTemplate, setSelectedTemplate] = useState<PromptTemplate | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch =
      template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleUseTemplate = (template: PromptTemplate) => {
    // In a real app, this would populate the chat interface
    console.log("Using template:", template.title)
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Prompt Templates</h2>
          <p className="text-muted-foreground">Pre-built prompts for common tasks</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Template
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Template</DialogTitle>
              <DialogDescription>Create a reusable prompt template for your team</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" placeholder="Template title" />
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Input id="category" placeholder="e.g., Development" />
                </div>
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Input id="description" placeholder="Brief description of the template" />
              </div>
              <div>
                <Label htmlFor="prompt">Prompt Template</Label>
                <Textarea
                  id="prompt"
                  placeholder="Enter your prompt template here. Use {variable} for dynamic content."
                  className="min-h-[200px]"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={() => setIsCreateDialogOpen(false)}>Create Template</Button>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {template.icon}
                  <CardTitle className="text-lg">{template.title}</CardTitle>
                </div>
                <Badge variant="secondary">{template.category}</Badge>
              </div>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="text-sm">
                  <span className="text-muted-foreground">Variables: </span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {template.variables.map((variable) => (
                      <Badge key={variable} variant="outline" className="text-xs">
                        {variable}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="text-sm text-muted-foreground">Used {template.usageCount} times</div>

                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleUseTemplate(template)} className="flex-1">
                    Use Template
                  </Button>
                  <Button size="sm" variant="outline">
                    <Copy className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Edit className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No templates found</h3>
          <p className="text-muted-foreground mb-4">Try adjusting your search or create a new template</p>
          <Button onClick={() => setIsCreateDialogOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Your First Template
          </Button>
        </div>
      )}
    </div>
  )
}
