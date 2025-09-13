import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import ChatInterface from "@/components/ChatInterface";

interface AIModel {
  id: string;
  name: string;
  description: string;
  isEnabled: boolean;
  icon: string;
  badgeColor?: string;
}

export default function Home() {
  const [models, setModels] = useState<AIModel[]>([
    {
      id: "gemini",
      name: "Gemini 2.5 Pro", 
      description: "Advanced reasoning and multimodal AI assistant with sophisticated problem-solving capabilities.",
      isEnabled: true,
      icon: "🧠",
      badgeColor: "default"
    },
    {
      id: "perplexity",
      name: "Perplexity Pro",
      description: "Real-time search and analysis AI that provides factual, up-to-date information from the web.",
      isEnabled: true,
      icon: "🔍",
      badgeColor: "default"
    },
    {
      id: "deepseek",
      name: "Deepseek R1",
      description: "Open-source reasoning model designed for complex problem-solving and analysis.",
      isEnabled: false,
      icon: "🤖",
      badgeColor: "secondary"
    }
  ]);

  const handleToggleModel = (id: string, enabled: boolean) => {
    setModels(prev => prev.map(model => 
      model.id === id ? { ...model, isEnabled: enabled } : model
    ));
  };

  const handleNewChat = () => {
    // This would clear the chat history in a real implementation
    console.log('Starting new chat conversation');
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar 
        models={models}
        onToggleModel={handleToggleModel}
        onNewChat={handleNewChat}
      />
      <ChatInterface models={models} />
    </div>
  );
}