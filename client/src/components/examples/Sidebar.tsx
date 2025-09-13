import Sidebar from '../Sidebar'
import { useState } from 'react'

export default function SidebarExample() {
  const [models, setModels] = useState([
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
    console.log('Starting new chat...');
  };

  return (
    <div className="bg-background">
      <Sidebar 
        models={models}
        onToggleModel={handleToggleModel}
        onNewChat={handleNewChat}
      />
    </div>
  )
}