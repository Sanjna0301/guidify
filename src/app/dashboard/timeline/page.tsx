import { timelineEvents } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function TimelinePage() {
  const getBadgeVariant = (type: string) => {
    switch(type) {
      case 'application': return 'default';
      case 'scholarship': return 'secondary';
      case 'admission': return 'outline';
      default: return 'default';
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Timeline Tracker</h1>
        <p className="text-muted-foreground">Stay on top of important dates for admissions, exams, and scholarships.</p>
      </div>

      <div className="relative">
        <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
        {timelineEvents.map((event, index) => (
          <div key={event.id} className="relative mb-8 flex items-center justify-between w-full">
            <div className={cn("order-1 w-5/12", index % 2 === 0 ? "text-right" : "text-left")}></div>
            <div className="z-10 flex items-center order-1 bg-primary shadow-xl w-10 h-10 rounded-full">
              <event.icon className="h-5 w-5 text-primary-foreground mx-auto" />
            </div>
            <div className={cn("order-1 w-5/12 px-4 py-2", index % 2 === 0 ? "text-left" : "text-right")}>
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className={cn("pb-2", index % 2 !== 0 && "items-end")}>
                  <p className="text-sm text-muted-foreground">{new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  <CardTitle className="text-lg">{event.title}</CardTitle>
                </CardHeader>
                <CardContent className={cn(index % 2 !== 0 && "text-right")}>
                  <CardDescription>{event.description}</CardDescription>
                  <Badge variant={getBadgeVariant(event.type)} className="mt-3 capitalize">{event.type}</Badge>
                </CardContent>
              </Card>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
