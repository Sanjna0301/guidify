
import { cn } from "@/lib/utils";
import { Compass } from "lucide-react";

export function Logo({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex items-center justify-center gap-2.5", className)} {...props}>
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-lg">
        <Compass className="h-6 w-6" />
      </div>
      <span className="text-xl font-bold tracking-tight text-foreground">Guidify</span>
    </div>
  );
}
