"use client"

import { useState } from "react"
import { ChatInterface } from "@/components/chat-interface"
import { ModelSelector } from "@/components/model-selector"
import { PromptTemplates } from "@/components/prompt-templates"
import { ConversationHistory } from "@/components/conversation-history"
import { SettingsPanel } from "@/components/settings-panel"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MessageSquare, Settings, BarChart3, FileText, History, Cpu, Menu, X } from "lucide-react"

type ActiveView = "chat" | "models" | "templates" | "history" | "settings" | "analytics"

export default function AIInterface() {
  const [activeView, setActiveView] = useState<ActiveView>("chat")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navigationItems = [
    { id: "chat" as const, label: "Chat", icon: MessageSquare },
    { id: "models" as const, label: "Models", icon: Cpu },
    { id: "templates" as const, label: "Templates", icon: FileText },
    { id: "history" as const, label: "History", icon: History },
    { id: "analytics" as const, label: "Analytics", icon: BarChart3 },
    { id: "settings" as const, label: "Settings", icon: Settings },
  ]

  const renderActiveView = () => {
    switch (activeView) {
      case "chat":
        return <ChatInterface />
      case "models":
        return <ModelSelector />
      case "templates":
        return <PromptTemplates />
      case "history":
        return <ConversationHistory />
      case "analytics":
        return <AnalyticsDashboard />
      case "settings":
        return <SettingsPanel />
      default:
        return <ChatInterface />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 md:hidden"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-sidebar border-r border-sidebar-border transform transition-transform duration-200 ease-in-out
        md:relative md:translate-x-0
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-sidebar-border">
            <h1 className="text-xl font-bold text-sidebar-foreground">AI Interface</h1>
            <p className="text-sm text-muted-foreground mt-1">Prototype Assessment</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <Button
                  key={item.id}
                  variant={activeView === item.id ? "default" : "ghost"}
                  className={`w-full justify-start gap-3 ${
                    activeView === item.id
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  }`}
                  onClick={() => {
                    setActiveView(item.id)
                    setSidebarOpen(false)
                  }}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Button>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-sidebar-border">
            <Card className="p-3">
              <p className="text-xs text-muted-foreground">Frontend Assessment</p>
              <p className="text-sm font-medium">AI Platform Prototype</p>
            </Card>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col md:ml-0">
        <main className="flex-1 overflow-hidden">{renderActiveView()}</main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  )
}
