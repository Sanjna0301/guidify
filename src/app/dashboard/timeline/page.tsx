'use client';
import { useState } from 'react';
import { timelineEvents } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { CalendarDays } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

export default function TimelinePage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  const eventsByDate = timelineEvents.reduce((acc, event) => {
    const eventDate = new Date(event.date);
    const dateString = format(eventDate, 'yyyy-MM-dd');
    if (!acc[dateString]) {
      acc[dateString] = [];
    }
    acc[dateString].push(event);
    return acc;
  }, {} as Record<string, typeof timelineEvents>);

  const highlightedDays = Object.keys(eventsByDate).map(dateStr => new Date(dateStr));
  const selectedDateString = date ? format(date, 'yyyy-MM-dd') : '';
  const selectedEvents = eventsByDate[selectedDateString] || [];
  
  const sortedAllEvents = [...timelineEvents].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());


  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">Important Dates & Deadlines</h1>
        <p className="text-muted-foreground">Stay on top of college admissions and exam schedules.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 shadow-md">
            <CardContent className="p-2 md:p-6 flex justify-center">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md"
                    modifiers={{ highlighted: highlightedDays }}
                    modifiersClassNames={{
                        highlighted: "bg-primary/20 text-primary-foreground rounded-full",
                    }}
                />
            </CardContent>
        </Card>
        
        <div className="space-y-4">
            <Card className="shadow-md">
                <CardHeader>
                    <CardTitle>
                        Events for {date ? format(date, 'PPP') : '...'}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {selectedEvents.length > 0 ? (
                        <div className="space-y-4">
                        {selectedEvents.map(event => {
                             const Icon = (LucideIcons as any)[event.icon] || LucideIcons.CalendarDays;
                            return (
                                <div key={event.id} className="flex items-start gap-4">
                                     <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                                         <Icon className="h-5 w-5" />
                                     </div>
                                    <div>
                                        <h4 className="font-semibold">{event.title}</h4>
                                        <p className="text-sm text-muted-foreground">{event.description}</p>
                                    </div>
                                </div>
                            )
                        })}
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground">No events scheduled for this day.</p>
                    )}
                </CardContent>
            </Card>

            <Card className="shadow-md">
                <CardHeader>
                    <CardTitle>Upcoming Deadlines</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {sortedAllEvents.slice(0, 5).map(event => (
                             <div key={event.id} className="flex items-center justify-between text-sm">
                                <div>
                                    <p className="font-medium">{event.title}</p>
                                    <p className="text-xs text-muted-foreground">{event.description}</p>
                                </div>
                                <Badge variant="outline">{format(new Date(event.date), 'dd MMM')}</Badge>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
