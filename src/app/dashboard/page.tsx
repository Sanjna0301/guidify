'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, GraduationCap, Map, BookOpen, CalendarDays, Lightbulb, Trophy } from 'lucide-react';
import { fetchSkillOfTheDay } from '@/app/actions';
import type { SkillOfTheDayOutput } from '@/ai/flows/skill-of-the-day';
import * as LucideIcons from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import { useCareerReadiness } from '@/hooks/use-career-readiness';

const featureCards = [
  {
    title: 'Personalized Recommendations',
    description: 'Take a short quiz to find courses and streams tailored to your interests and strengths.',
    href: '/dashboard/recommendations',
    icon: GraduationCap,
    cta: 'Start Quiz'
  },
  {
    title: 'Explore Career Paths',
    description: 'Discover various career options, from required degrees to job prospects and beyond.',
    href: '/dashboard/career-paths',
    icon: Map,
    cta: 'Explore Paths'
  },
  {
    title: 'Find Colleges',
    description: 'Search for government colleges, check their programs, and view admission criteria.',
    href: '/dashboard/colleges',
    icon: BookOpen,
    cta: 'Search Colleges'
  },
];

function SkillOfTheDay() {
  const [skill, setSkill] = useState<SkillOfTheDayOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadSkill() {
      setIsLoading(true);
      // For now, we'll hardcode "Technology". This can be dynamic later.
      const response = await fetchSkillOfTheDay({ fieldOfInterest: 'Technology' });
      if (response.success && response.data) {
        setSkill(response.data);
      } else {
        // Handle error case, maybe set a default skill
        console.error(response.error);
      }
      setIsLoading(false);
    }
    loadSkill();
  }, []);

  if (isLoading) {
    return (
       <Card className="shadow-sm hover:shadow-lg transition-shadow">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-xl">Skill of the Day</CardTitle>
              <CardDescription>A daily dose of knowledge.</CardDescription>
            </div>
             <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Lightbulb className="h-6 w-6" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-4 w-1/3 mb-2" />
          <Skeleton className="h-8 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (!skill) return null;

  const Icon = (LucideIcons as any)[skill.icon] || Lightbulb;

  return (
    <Card className="shadow-sm hover:shadow-lg transition-shadow">
       <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl">Skill of the Day: {skill.skillName}</CardTitle>
            <CardDescription>A daily dose of knowledge.</CardDescription>
          </div>
           <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{skill.description}</p>
      </CardContent>
    </Card>
  );
}

function CareerReadinessScore() {
  const { score, completedTasks } = useCareerReadiness();
  const totalTasks = 3;
  const progress = (completedTasks / totalTasks) * 100;

  return (
    <Card className="shadow-sm hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <CardTitle className="text-xl">Career Readiness</CardTitle>
            <CardDescription>Complete tasks to boost your score.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-muted-foreground">Progress</p>
          <p className="text-lg font-bold text-accent">{score} Points</p>
        </div>
        <Progress value={progress} className="w-full" />
        <p className="text-xs text-muted-foreground mt-2 text-center">{completedTasks} of {totalTasks} tasks completed</p>
      </CardContent>
    </Card>
  );
}


export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Welcome to your Dashboard</h1>
        <p className="text-muted-foreground">Here&apos;s a quick overview of your journey with Guidify.</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
         <SkillOfTheDay />
         <CareerReadinessScore />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featureCards.map((feature) => (
          <Card key={feature.title} className="flex flex-col justify-between shadow-sm hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <feature.icon className="h-6 w-6" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href={feature.href}>
                  {feature.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      
       <Card className="shadow-sm hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <CalendarDays className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-xl">Timeline Tracker</CardTitle>
                  <CardDescription>Stay updated with important admission dates and scholarship deadlines.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
               <p className="text-sm text-muted-foreground mb-4">Create a personalized timeline to stay on track for your exams.</p>
                <Button variant="outline" asChild>
                    <Link href="/dashboard/timeline">
                      Generate Schedule
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
    </div>
  );
}
