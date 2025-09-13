import AIResponseCard from '../AIResponseCard'
import { useState } from 'react'

export default function AIResponseCardExample() {
  const [isLoading, setIsLoading] = useState(false);
  
  const sampleResponse = "I don't have a personal name like a product number. I'm an AI conversational assistant created by Anthropic. I can help you with various tasks like answering questions, providing explanations, and helping with creative or analytical work. You can think of me as a conversational AI designed to be helpful, harmless, and honest. Would you like me to explain more about how I can help you, or are you specifically interested in technical details about the system behind me?";

  return (
    <div className="p-6 bg-background min-h-screen">
      <div className="max-w-md">
        <AIResponseCard
          modelId="gemini"
          modelName="Gemini 2.5 Pro"
          modelIcon="🧠"
          response={sampleResponse}
          isLoading={isLoading}
          onCopy={(text) => console.log('Copied:', text)}
          onLike={(modelId) => console.log('Liked:', modelId)}
          onShare={(modelId, response) => console.log('Shared:', modelId, response)}
        />
        
        <button 
          onClick={() => setIsLoading(!isLoading)}
          className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md"
        >
          Toggle Loading
        </button>
      </div>
    </div>
  )
}