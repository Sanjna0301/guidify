'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { createStudySchedule } from '@/app/actions';
import type { GenerateStudyScheduleOutput } from '@/ai/flows/generate-study-schedule';
import { useToast } from '@/hooks/use-toast';
import { CalendarIcon, Loader2, Sparkles } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { useCareerReadiness } from '@/hooks/use-career-readiness';


const formSchema = z.object({
  examName: z.string().min(3, 'Please enter a valid exam name.'),
  examDate: z.date({
    required_error: 'An exam date is required.',
  }),
});

type FormData = z.infer<typeof formSchema>;

export default function TimelinePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [schedule, setSchedule] = useState<GenerateStudyScheduleOutput | null>(null);
  const { toast } = useToast();
  const { completeTask } = useCareerReadiness();


  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    setSchedule(null);
    const response = await createStudySchedule({
      examName: data.examName,
      examDate: format(data.examDate, 'yyyy-MM-dd'),
    });
    setIsLoading(false);

    if (response.success && response.data) {
      setSchedule(response.data);
      completeTask('generateSchedule');
    } else {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: response.error || 'Could not generate the schedule. Please try again.',
      });
    }
  };

  const renderTimeline = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center gap-4 py-12">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-muted-foreground">Your personal study plan is being crafted by our AI...</p>
        </div>
      );
    }

    if (!schedule) return null;
    
    // Sort milestones by date
    const sortedMilestones = [...schedule.milestones].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    return (
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-center mb-2 flex items-center justify-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            Your Personalized Study Timeline
        </h2>
        <p className="text-muted-foreground text-center mb-8">Follow these milestones to stay on track for your exam!</p>
        <div className="relative">
          <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
          {sortedMilestones.map((event, index) => {
            const Icon = (LucideIcons as any)[event.icon] || LucideIcons.BookOpen;
            return (
              <div key={index} className="relative mb-8 flex items-center justify-between w-full">
                <div className={cn("order-1 w-5/12", index % 2 === 0 ? "text-right" : "text-left")}></div>
                <div className="z-10 flex items-center order-1 bg-primary shadow-xl w-10 h-10 rounded-full">
                  <Icon className="h-5 w-5 text-primary-foreground mx-auto" />
                </div>
                <div className={cn("order-1 w-5/12 px-4 py-2", index % 2 === 0 ? "text-left" : "text-right")}>
                  <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className={cn("pb-2", index % 2 !== 0 && "items-end")}>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(event.date), 'PPP')}
                      </p>
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                    </CardHeader>
                    <CardContent className={cn(index % 2 !== 0 && "text-right")}>
                      <CardDescription>{event.description}</CardDescription>
                    </CardContent>
                  </Card>
                </div>
              </div>
            );
          })}
        </div>
        <div className="text-center mt-8">
            <Button variant="outline" onClick={() => {setSchedule(null); form.reset()}}>
                Create a New Schedule
            </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto">
      {!schedule && !isLoading && (
      <Card className="shadow-lg">
        <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <CalendarIcon className="h-8 w-8" />
            </div>
          <CardTitle className="text-3xl font-bold">Personalized Timeline Generator</CardTitle>
          <CardDescription>Enter your exam details, and our AI will create a custom study schedule for you.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="examName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Exam Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Final Physics Exam" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="examDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Exam Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-full pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Generate Schedule'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      )}
      {renderTimeline()}
    </div>
  );
}
