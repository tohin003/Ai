import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, ThumbsUp, Share2, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AIResponseCardProps {
  modelId: string;
  modelName: string;
  modelIcon: string;
  response: string;
  isLoading?: boolean;
  onCopy?: (text: string) => void;
  onLike?: (modelId: string) => void;
  onShare?: (modelId: string, response: string) => void;
}

export default function AIResponseCard({
  modelId,
  modelName,
  modelIcon,
  response,
  isLoading = false,
  onCopy,
  onLike,
  onShare
}: AIResponseCardProps) {
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (onCopy) {
      onCopy(response);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      console.log(`Copied response from ${modelName}`);
    }
  };

  const handleLike = () => {
    setLiked(!liked);
    if (onLike) {
      onLike(modelId);
    }
    console.log(`${liked ? 'Unliked' : 'Liked'} response from ${modelName}`);
  };

  const handleShare = () => {
    if (onShare) {
      onShare(modelId, response);
      console.log(`Shared response from ${modelName}`);
    }
  };

  return (
    <Card className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pb-3 border-b border-card-border">
        <div className="flex items-center gap-2">
          <span className="text-lg">{modelIcon}</span>
          <span className="font-medium text-sm" data-testid={`text-model-name-${modelId}`}>
            {modelName}
          </span>
          <Badge variant="outline" className="text-xs">
            <ExternalLink className="w-3 h-3 mr-1" />
          </Badge>
        </div>
        <Badge 
          variant={isLoading ? "secondary" : "default"} 
          className="text-xs"
          data-testid={`badge-status-${modelId}`}
        >
          {isLoading ? "Generating..." : "Ready"}
        </Badge>
      </div>

      {/* Content */}
      <div className="flex-1 p-4">
        <div 
          className="text-sm text-card-foreground leading-relaxed min-h-[100px] max-h-[400px] overflow-y-auto"
          data-testid={`text-response-${modelId}`}
        >
          {isLoading ? (
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-100"></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-200"></div>
            </div>
          ) : (
            response
          )}
        </div>
      </div>

      {/* Footer Actions */}
      {!isLoading && response && (
        <div className="flex items-center gap-2 p-4 pt-0 border-t border-card-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className="h-8"
            data-testid={`button-copy-${modelId}`}
          >
            <Copy className="w-4 h-4 mr-1" />
            {copied ? "Copied!" : "Copy"}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLike}
            className={`h-8 ${liked ? 'text-chart-2' : ''}`}
            data-testid={`button-like-${modelId}`}
          >
            <ThumbsUp className="w-4 h-4 mr-1" />
            {liked ? "Liked" : "Like"}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleShare}
            className="h-8"
            data-testid={`button-share-${modelId}`}
          >
            <Share2 className="w-4 h-4 mr-1" />
            Share
          </Button>
        </div>
      )}
    </Card>
  );
}