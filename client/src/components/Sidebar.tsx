import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import AIModelCard from "./AIModelCard";

interface AIModel {
  id: string;
  name: string;
  description: string;
  isEnabled: boolean;
  icon: string;
  badgeColor?: string;
}

interface SidebarProps {
  models: AIModel[];
  onToggleModel: (id: string, enabled: boolean) => void;
  onNewChat: () => void;
}

export default function Sidebar({ models, onToggleModel, onNewChat }: SidebarProps) {
  return (
    <div className="w-80 h-screen bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">AI</span>
          </div>
          <h1 className="font-semibold text-lg text-sidebar-foreground" data-testid="text-app-title">
            AI Fiesta
          </h1>
        </div>
        <Button 
          onClick={() => {
            onNewChat();
            console.log('New chat started');
          }}
          className="w-full"
          data-testid="button-new-chat"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Chat
        </Button>
      </div>

      {/* Models Section */}
      <div className="flex-1 overflow-auto p-4">
        <div className="space-y-2 mb-6">
          <h2 className="text-sm font-medium text-sidebar-foreground mb-4">
            AI Models
          </h2>
          <div className="space-y-3">
            {models.map((model) => (
              <AIModelCard
                key={model.id}
                {...model}
                onToggle={onToggleModel}
              />
            ))}
          </div>
        </div>

        {/* Projects Section */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-sidebar-foreground">Projects</h3>
          <p className="text-xs text-muted-foreground">Today</p>
          <p className="text-sm text-muted-foreground cursor-pointer hover-elevate p-2 rounded-md">
            Which model are you?
          </p>
        </div>

        {/* Bottom Section */}
        <div className="mt-auto pt-6 space-y-2">
          <div className="bg-card p-3 rounded-lg">
            <h4 className="text-sm font-medium text-card-foreground">Free Plan</h4>
            <p className="text-xs text-muted-foreground">1 / 3 messages used</p>
          </div>
          <Button variant="outline" size="sm" className="w-full">
            Upgrade Plan
          </Button>
          <Button variant="ghost" size="sm" className="w-full justify-start">
            Settings
          </Button>
        </div>
      </div>
    </div>
  );
}