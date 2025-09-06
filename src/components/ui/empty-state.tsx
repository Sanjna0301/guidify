import { cn } from "@/lib/utils";
import { LucideIcon, SearchX } from "lucide-react";

interface EmptyStateProps {
    icon?: LucideIcon;
    title?: string;
    description?: string;
    className?: string;
}

export function EmptyState({ 
    icon: Icon = SearchX, 
    title = "No Results Found", 
    description = "Your search did not return any results. Please try a different query.",
    className 
}: EmptyStateProps) {
  return (
    <div className={cn("col-span-full flex flex-col items-center justify-center py-16 px-4 text-center", className)}>
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-6">
            <Icon className="h-10 w-10 text-primary" />
        </div>
      <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
      <p className="mt-2 text-lg text-muted-foreground">{description}</p>
    </div>
  );
}
