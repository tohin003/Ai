import AIModelCard from '../AIModelCard'
import { useState } from 'react'

export default function AIModelCardExample() {
  const [enabled, setEnabled] = useState(true);
  
  return (
    <div className="p-6 bg-background min-h-screen">
      <AIModelCard
        id="gemini"
        name="Gemini 2.5 Pro"
        description="Advanced reasoning and multimodal AI assistant with sophisticated problem-solving capabilities."
        isEnabled={enabled}
        onToggle={(id, enabled) => setEnabled(enabled)}
        icon="🧠"
        badgeColor="default"
      />
    </div>
  )
}