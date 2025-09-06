
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, GraduationCap, Map, BookOpen, CalendarDays, Lightbulb, Trophy, School, Quote, CalendarCheck } from 'lucide-react';
import { fetchSkillOfTheDay } from '@/app/actions';
import type { SkillOfTheDayOutput } from '@/ai/flows/skill-of-the-day';
import * as LucideIcons from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import { useCareerReadiness } from '@/hooks/use-career-readiness';

const featureCards = [
  {
    title: 'Personalized Recommendations',
    description: 'Find courses and streams tailored to your interests and strengths.',
    href: '/dashboard/recommendations',
    icon: GraduationCap,
    cta: 'Start Quiz'
  },
  {
    title: 'Explore Career Paths',
    description: 'Discover career options, from required degrees to job prospects.',
    href: '/dashboard/career-paths',
    icon: Map,
    cta: 'Explore Paths'
  },
  {
    title: 'Find Colleges',
    description: 'Search for colleges, check their programs, and admission criteria.',
    href: '/dashboard/colleges',
    icon: School,
    cta: 'Search Colleges'
  },
];

const motivationalQuotes = [
    "The secret to getting ahead is getting started.",
    "The expert in anything was once a beginner.",
    "Believe you can and you're halfway there.",
    "The only way to do great work is to love what you do.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "Don't watch the clock; do what it does. Keep going.",
    "The future belongs to those who believe in the beauty of their dreams."
];

const containerVariants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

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
        console.error(response.error);
      }
      setIsLoading(false);
    }
    loadSkill();
  }, []);
  
  const CardSkeleton = () => (
     <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-2">
               <Skeleton className="h-5 w-32" />
               <Skeleton className="h-4 w-48" />
            </div>
             <Skeleton className="h-12 w-12 rounded-full" />
          </div>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-8 w-full" />
        </CardContent>
      </Card>
  )

  if (isLoading) {
    return <CardSkeleton />;
  }

  if (!skill) return null;

  const Icon = (LucideIcons as any)[skill.icon] || Lightbulb;

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-transparent">
       <CardHeader>
        <div className="flex items-center justify-between">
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
  const { score, completedTasks, totalTasks } = useCareerReadiness();
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent-foreground">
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
          <p className="text-lg font-bold text-primary">{score} Points</p>
        </div>
        <Progress value={progress} className="w-full h-2" />
        <p className="text-xs text-muted-foreground mt-2 text-center">{completedTasks} of {totalTasks} tasks completed</p>
      </CardContent>
    </Card>
  );
}


export default function DashboardPage() {
    const [quote, setQuote] = useState('');

    useEffect(() => {
        setQuote(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);
    }, []);

  return (
    <div className="flex flex-col gap-8">
      <motion.header initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Welcome back, Student!</h1>
        <p className="text-muted-foreground mt-2 flex items-center gap-2">
            <Quote className="h-4 w-4" />
            <em>{quote}</em>
        </p>
      </motion.header>

      <motion.div 
        className="grid gap-6 md:grid-cols-2"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
         <motion.div variants={itemVariants}><SkillOfTheDay /></motion.div>
         <motion.div variants={itemVariants}><CareerReadinessScore /></motion.div>
      </motion.div>

      <motion.div 
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {featureCards.map((feature, i) => (
          <motion.div key={feature.title} variants={itemVariants}>
            <Card className="flex flex-col justify-between h-full shadow-sm hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="pr-4">
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                      <CardDescription className="mt-1">{feature.description}</CardDescription>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                    <feature.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardHeader>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={feature.href}>
                    {feature.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
           </motion.div>
        ))}
      </motion.div>
      
       <motion.div variants={itemVariants}>
         <Card className="shadow-sm hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary flex-shrink-0">
                      <CalendarCheck className="h-8 w-8" />
                  </div>
                  <div className="flex-grow text-center md:text-left">
                    <CardTitle className="text-xl">AI-Powered Roadmap</CardTitle>
                    <CardDescription className="mt-1">Get a personalized timeline for any academic goal, from exam prep to college applications, based on your profile.</CardDescription>
                  </div>
                  <Button variant="outline" asChild className="w-full md:w-auto flex-shrink-0">
                      <Link href="/dashboard/roadmap">
                        Go to Roadmap
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                  </Button>
              </CardContent>
          </Card>
        </motion.div>
    </div>
  );
}
