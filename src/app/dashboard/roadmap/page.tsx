
'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { createStudySchedule, fetchUserRoadmap } from '@/app/actions';
import type { GenerateStudyScheduleOutput } from '@/ai/flows/generate-study-schedule';
import { useToast } from '@/hooks/use-toast';
import { CalendarCheck, Loader2, Sparkles, AlertTriangle, FileQuestion } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import Link from 'next/link';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/lib/firebase';

function RoadmapContent() {
  const searchParams = useSearchParams();
  const goal = searchParams.get('goal');
  const [user, authLoading] = useAuthState(auth);
  
  const [isLoading, setIsLoading] = useState(true);
  const [schedule, setSchedule] = useState<GenerateStudyScheduleOutput | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (authLoading) {
      return;
    }
    if (!user || !goal) {
      setIsLoading(false);
      return;
    }

    const generateOrFetchRoadmap = async () => {
      setIsLoading(true);
      setSchedule(null);

      // First, try to fetch an existing roadmap
      const fetchResponse = await fetchUserRoadmap(user.uid, goal);
      if (fetchResponse.success && fetchResponse.data) {
        setSchedule(fetchResponse.data as GenerateStudyScheduleOutput);
        setIsLoading(false);
        return;
      }

      // If no roadmap exists, generate a new one
      const response = await createStudySchedule(user.uid, { goal });
      setIsLoading(false);

      if (response.success && response.data) {
        setSchedule(response.data);
      } else {
        toast({
          variant: 'destructive',
          title: 'An error occurred',
          description: response.error || 'Could not generate the roadmap. Please try again.',
        });
      }
    };

    generateOrFetchRoadmap();
  }, [goal, toast, user, authLoading]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground">Your personal roadmap is being crafted by our AI...</p>
      </div>
    );
  }

  if (!goal) {
     return (
      <Card className="shadow-lg text-center">
        <CardHeader>
           <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                <FileQuestion className="h-8 w-8" />
            </div>
            <CardTitle className="text-2xl">No Goal Specified</CardTitle>
            <CardDescription>
                To generate a roadmap, you first need to complete a recommendation assessment.
            </CardDescription>
        </CardHeader>
        <CardContent>
           <Button asChild>
            <Link href="/dashboard/recommendations">
                Go to Recommendations
            </Link>
           </Button>
        </CardContent>
      </Card>
    );
  }

  if (!schedule) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
        <AlertTriangle className="h-10 w-10 text-destructive" />
        <h2 className="text-xl font-semibold">Could not generate roadmap</h2>
        <p className="text-muted-foreground">There was an error creating your roadmap. Please try again.</p>
        <Button variant="outline" asChild>
            <Link href={`/dashboard/roadmap?goal=${encodeURIComponent(goal)}`}>
                Retry Generation
            </Link>
        </Button>
      </div>
    );
  }
  
  const sortedMilestones = [...schedule.milestones].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="mt-2">
      <h2 className="text-2xl font-bold text-center mb-2 flex items-center justify-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          Your Personalized Roadmap
      </h2>
      <p className="text-muted-foreground text-center mb-8">Follow these milestones for your goal: "{goal}"</p>
      <div className="relative pt-4">
        <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
        {sortedMilestones.map((event, index) => {
          const Icon = (LucideIcons as any)[event.icon] || LucideIcons.BookOpen;
          const isOdd = index % 2 !== 0;
          return (
            <div key={index} className={cn(
              "relative mb-8 flex w-full items-center",
              isOdd ? "flex-row-reverse" : ""
            )}>
              <div className="w-5/12">
                <Card className={cn("shadow-sm hover:shadow-md transition-shadow", isOdd ? "text-right" : "text-left")}>
                  <CardHeader className={cn("pb-2", isOdd && "items-end")}>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(event.date), 'PPP')}
                    </p>
                    <CardTitle className="text-lg">{event.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{event.description}</CardDescription>
                  </CardContent>
                </Card>
              </div>
              <div className="z-10 flex items-center order-1 bg-primary shadow-xl w-10 h-10 rounded-full">
                <Icon className="h-5 w-5 text-primary-foreground mx-auto" />
              </div>
              <div className="w-5/12"></div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function RoadmapPage() {
    return (
        <div className="max-w-4xl mx-auto">
             <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <CalendarCheck className="h-8 w-8" />
                    </div>
                <CardTitle className="text-3xl font-bold">Personalized Roadmap</CardTitle>
                <CardDescription>An AI-generated timeline to guide you towards your academic goals.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Suspense fallback={<div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
                        <RoadmapContent />
                    </Suspense>
                </CardContent>
            </Card>
        </div>
    )
}
