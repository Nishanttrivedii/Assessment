"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Brain, Zap, Shield, Cpu } from "lucide-react"

interface AIModel {
  id: string
  name: string
  provider: string
  description: string
  capabilities: string[]
  pricing: string
  performance: number
  accuracy: number
  speed: number
  icon: React.ReactNode
}

const models: AIModel[] = [
  {
    id: "gpt-4",
    name: "GPT-4",
    provider: "OpenAI",
    description: "Most capable model for complex reasoning and creative tasks",
    capabilities: ["Text Generation", "Code", "Analysis", "Creative Writing"],
    pricing: "$0.03/1K tokens",
    performance: 95,
    accuracy: 98,
    speed: 75,
    icon: <Brain className="h-5 w-5" />,
  },
  {
    id: "gpt-3.5-turbo",
    name: "GPT-3.5 Turbo",
    provider: "OpenAI",
    description: "Fast and efficient for most conversational tasks",
    capabilities: ["Text Generation", "Conversation", "Summarization"],
    pricing: "$0.002/1K tokens",
    performance: 85,
    accuracy: 90,
    speed: 95,
    icon: <Zap className="h-5 w-5" />,
  },
  {
    id: "claude-3",
    name: "Claude 3",
    provider: "Anthropic",
    description: "Excellent for analysis and safe, helpful responses",
    capabilities: ["Analysis", "Research", "Safety", "Reasoning"],
    pricing: "$0.025/1K tokens",
    performance: 92,
    accuracy: 95,
    speed: 80,
    icon: <Shield className="h-5 w-5" />,
  },
  {
    id: "llama-2",
    name: "Llama 2",
    provider: "Meta",
    description: "Open-source model for customizable applications",
    capabilities: ["Text Generation", "Open Source", "Customizable"],
    pricing: "Free/Self-hosted",
    performance: 80,
    accuracy: 85,
    speed: 90,
    icon: <Cpu className="h-5 w-5" />,
  },
]

export function ModelSelector() {
  const [selectedModel, setSelectedModel] = useState<string>("gpt-4")
  const [temperature, setTemperature] = useState([0.7])
  const [maxTokens, setMaxTokens] = useState([2048])

  const currentModel = models.find((m) => m.id === selectedModel)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold">AI Model Selection</h2>
        <p className="text-muted-foreground">Choose and configure your AI model</p>
      </div>

      {/* Model Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {models.map((model) => (
          <Card
            key={model.id}
            className={`cursor-pointer transition-all hover:shadow-md ${
              selectedModel === model.id ? "ring-2 ring-accent" : ""
            }`}
            onClick={() => setSelectedModel(model.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {model.icon}
                  <CardTitle className="text-lg">{model.name}</CardTitle>
                </div>
                <Badge variant="secondary">{model.provider}</Badge>
              </div>
              <CardDescription>{model.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1">
                  {model.capabilities.map((cap) => (
                    <Badge key={cap} variant="outline" className="text-xs">
                      {cap}
                    </Badge>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <div className="text-muted-foreground">Performance</div>
                    <div className="font-medium">{model.performance}%</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Accuracy</div>
                    <div className="font-medium">{model.accuracy}%</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Speed</div>
                    <div className="font-medium">{model.speed}%</div>
                  </div>
                </div>

                <div className="text-sm">
                  <span className="text-muted-foreground">Pricing: </span>
                  <span className="font-medium">{model.pricing}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Configuration Panel */}
      {currentModel && (
        <Card>
          <CardHeader>
            <CardTitle>Model Configuration</CardTitle>
            <CardDescription>Fine-tune {currentModel.name} parameters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label>Temperature: {temperature[0]}</Label>
                <Slider
                  value={temperature}
                  onValueChange={setTemperature}
                  max={2}
                  min={0}
                  step={0.1}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground">
                  Controls randomness. Lower values for focused responses.
                </p>
              </div>

              <div className="space-y-3">
                <Label>Max Tokens: {maxTokens[0]}</Label>
                <Slider
                  value={maxTokens}
                  onValueChange={setMaxTokens}
                  max={4096}
                  min={256}
                  step={256}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground">Maximum length of the response.</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button>Apply Configuration</Button>
              <Button variant="outline">Reset to Defaults</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
