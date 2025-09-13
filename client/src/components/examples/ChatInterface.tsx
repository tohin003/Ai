import ChatInterface from '../ChatInterface'

export default function ChatInterfaceExample() {
  const models = [
    {
      id: "gemini",
      name: "Gemini 2.5 Pro",
      icon: "🧠",
      isEnabled: true
    },
    {
      id: "perplexity", 
      name: "Perplexity Pro",
      icon: "🔍",
      isEnabled: true
    },
    {
      id: "deepseek",
      name: "Deepseek R1",
      icon: "🤖",
      isEnabled: false
    }
  ];

  return (
    <div className="bg-background min-h-screen flex">
      <div className="flex-1">
        <ChatInterface models={models} />
      </div>
    </div>
  )
}