import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full max-w-sm mx-auto text-center px-4">
      <div className="w-16 h-16 rounded-full bg-sidebar-accent flex items-center justify-center mb-6">
        <Bell className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-display font-semibold text-foreground mb-2">
        {title}
      </h3>
      <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
        {description}
      </p>
      {actionLabel && (
        <Button 
          onClick={onAction}
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-8"
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}