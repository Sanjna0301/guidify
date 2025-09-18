'use client';

import { timelineEvents } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { CalendarDays } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

export default function TimelinePage() {
  const sortedEvents = [...timelineEvents].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Important Dates & Deadlines</h1>
        <p className="text-muted-foreground">Stay on top of college admissions and exam schedules.</p>
      </div>
      <div className="relative pt-4">
        <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
        {sortedEvents.map((event, index) => {
          const Icon = (LucideIcons as any)[event.icon] || LucideIcons.CalendarDays;
          const isOdd = index % 2 !== 0;
          return (
            <div key={event.id} className={cn(
              "relative mb-8 flex w-full items-center",
              isOdd ? "flex-row-reverse" : ""
            )}>
              <div className="w-5/12">
                <Card className={cn("shadow-md hover:shadow-lg transition-shadow", isOdd ? "text-right" : "text-left")}>
                  <CardHeader className={cn("pb-2", isOdd && "items-end")}>
                    <p className="text-sm font-semibold text-primary">
                      {format(new Date(event.date), 'PPP')}
                    </p>
                    <CardTitle className="text-xl">{event.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{event.description}</CardDescription>
                  </CardContent>
                </Card>
              </div>
              <div className="z-10 flex items-center order-1 bg-primary shadow-xl w-12 h-12 rounded-full">
                <Icon className="h-6 w-6 text-primary-foreground mx-auto" />
              </div>
              <div className="w-5/12"></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
