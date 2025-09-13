import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface AIModelCardProps {
  id: string;
  name: string;
  description: string;
  isEnabled: boolean;
  onToggle: (id: string, enabled: boolean) => void;
  icon: string;
  badgeColor?: string;
}

export default function AIModelCard({
  id,
  name,
  description,
  isEnabled,
  onToggle,
  icon,
  badgeColor = "default"
}: AIModelCardProps) {
  return (
    <Card className="p-4 space-y-3 hover-elevate">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-2xl">{icon}</div>
          <div>
            <h3 className="font-medium text-sm" data-testid={`text-model-name-${id}`}>{name}</h3>
            <Badge 
              variant={isEnabled ? "default" : "secondary"} 
              className={`text-xs ${isEnabled ? 'bg-chart-2 text-white' : ''}`}
              data-testid={`badge-status-${id}`}
            >
              {isEnabled ? "Enabled" : "Disabled"}
            </Badge>
          </div>
        </div>
        <Switch
          checked={isEnabled}
          onCheckedChange={(checked) => {
            onToggle(id, checked);
            console.log(`${name} ${checked ? 'enabled' : 'disabled'}`);
          }}
          data-testid={`switch-toggle-${id}`}
        />
      </div>
      <p className="text-muted-foreground text-sm leading-relaxed" data-testid={`text-description-${id}`}>
        {description}
      </p>
    </Card>
  );
}