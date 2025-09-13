import ChatInput from '../ChatInput'

export default function ChatInputExample() {
  const handleSendMessage = (message: string) => {
    console.log('Message received:', message);
  };

  return (
    <div className="bg-background min-h-screen flex flex-col">
      <div className="flex-1 flex items-end">
        <div className="w-full">
          <ChatInput 
            onSendMessage={handleSendMessage}
            placeholder="Ask me anything..."
          />
        </div>
      </div>
    </div>
  )
}