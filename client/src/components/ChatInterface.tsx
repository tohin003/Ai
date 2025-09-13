import { useState } from "react";
import AIResponseCard from "./AIResponseCard";
import ChatInput from "./ChatInput";
import { apiRequest } from "@/lib/queryClient";

interface AIModel {
  id: string;
  name: string;
  icon: string;
  isEnabled: boolean;
}

interface ChatMessage {
  id: string;
  message: string;
  responses: Record<string, {
    response: string;
    isLoading: boolean;
  }>;
}

interface ChatInterfaceProps {
  models: AIModel[];
}

export default function ChatInterface({ models }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentMessage, setCurrentMessage] = useState<ChatMessage | null>(null);

  const enabledModels = models.filter(model => model.isEnabled);

  const handleSendMessage = async (messageText: string) => {
    if (enabledModels.length === 0) return;

    const messageId = Date.now().toString();
    
    // Create initial message with loading responses for enabled models
    const newMessage: ChatMessage = {
      id: messageId,
      message: messageText,
      responses: {}
    };

    // Initialize loading states for enabled models
    enabledModels.forEach(model => {
      newMessage.responses[model.id] = {
        response: "",
        isLoading: true
      };
    });

    setCurrentMessage(newMessage);
    setMessages(prev => [...prev, newMessage]);

    try {
      // Call real backend API
      const response = await apiRequest("POST", "/api/chat", {
        message: messageText,
        enabledModels: enabledModels.map(model => model.id),
        chatId: null // Create new chat for now
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const data = await response.json();
      
      // Update message with real AI responses
      const finalResponses: Record<string, { response: string; isLoading: boolean }> = {};
      
      data.aiResponses.forEach((aiResponse: any) => {
        finalResponses[aiResponse.modelId] = {
          response: aiResponse.error ? `Error: ${aiResponse.error}` : aiResponse.response,
          isLoading: false
        };
      });

      const updatedMessage = {
        ...newMessage,
        responses: finalResponses
      };

      setMessages(prevMessages => 
        prevMessages.map(msg => 
          msg.id === messageId ? updatedMessage : msg
        )
      );
      setCurrentMessage(updatedMessage);

    } catch (error) {
      console.error("Failed to send message:", error);
      
      // Show error in all enabled models
      const errorResponses: Record<string, { response: string; isLoading: boolean }> = {};
      enabledModels.forEach(model => {
        errorResponses[model.id] = {
          response: "Sorry, there was an error processing your request. Please try again.",
          isLoading: false
        };
      });

      const errorMessage = {
        ...newMessage,
        responses: errorResponses
      };

      setMessages(prevMessages => 
        prevMessages.map(msg => 
          msg.id === messageId ? errorMessage : msg
        )
      );
      setCurrentMessage(errorMessage);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
  };

  const handleLike = (modelId: string) => {
    console.log(`Liked response from model: ${modelId}`);
  };

  const handleShare = (modelId: string, response: string) => {
    console.log(`Sharing response from ${modelId}:`, response.substring(0, 100) + "...");
  };

  if (enabledModels.length === 0) {
    return (
      <div className="flex-1 flex flex-col">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <p className="text-lg mb-2">No AI models enabled</p>
            <p className="text-sm">Enable at least one AI model from the sidebar to start chatting</p>
          </div>
        </div>
        <ChatInput 
          onSendMessage={handleSendMessage} 
          disabled={true}
          placeholder="Enable an AI model to start chatting..."
        />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Chat Messages Area */}
      <div className="flex-1 overflow-auto p-6">
        <div className="space-y-8 max-w-6xl mx-auto">
          {/* Show enabled models immediately */}
          {messages.length === 0 && (
            <div className="space-y-6">
              <div className="text-center text-muted-foreground max-w-md mx-auto">
                <h3 className="text-xl font-medium mb-2">Which model are you?</h3>
                <p className="text-sm mb-6">
                  Start a conversation with your enabled AI models. Each will respond with their unique perspective and capabilities.
                </p>
              </div>
              
              {/* Show chat spaces for enabled models */}
              {enabledModels.length > 0 && (
                <div className={`grid gap-4 ${
                  enabledModels.length === 1 ? 'grid-cols-1 max-w-2xl mx-auto' :
                  enabledModels.length === 2 ? 'grid-cols-1 md:grid-cols-2' :
                  'grid-cols-1 lg:grid-cols-3'
                }`}>
                  {enabledModels.map((model) => (
                    <AIResponseCard
                      key={`ready-${model.id}`}
                      modelId={model.id}
                      modelName={model.name}
                      modelIcon={model.icon}
                      response="Ready to chat! Send a message below to get started."
                      isLoading={false}
                      onCopy={handleCopy}
                      onLike={handleLike}
                      onShare={handleShare}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
          
          {/* Existing messages */}
          {messages.map((message) => (
            <div key={message.id} className="space-y-4">
              {/* User Message */}
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm font-medium mb-1">You asked:</p>
                <p className="text-foreground">{message.message}</p>
              </div>
              
              {/* AI Responses */}
              <div className={`grid gap-4 ${
                enabledModels.length === 1 ? 'grid-cols-1 max-w-2xl mx-auto' :
                enabledModels.length === 2 ? 'grid-cols-1 md:grid-cols-2' :
                'grid-cols-1 lg:grid-cols-3'
              }`}>
                {enabledModels.map((model) => (
                  <AIResponseCard
                    key={`${message.id}-${model.id}`}
                    modelId={model.id}
                    modelName={model.name}
                    modelIcon={model.icon}
                    response={message.responses[model.id]?.response || ""}
                    isLoading={message.responses[model.id]?.isLoading || false}
                    onCopy={handleCopy}
                    onLike={handleLike}
                    onShare={handleShare}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Input */}
      <ChatInput 
        onSendMessage={handleSendMessage}
        placeholder="Ask me anything..."
      />
    </div>
  );
}