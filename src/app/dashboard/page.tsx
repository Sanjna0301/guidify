
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, GraduationCap, Map, School, Lightbulb, Quote, CalendarCheck, Briefcase } from 'lucide-react';
import { fetchSkillOfTheDay, fetchDayInTheLife } from '@/app/actions';
import type { SkillOfTheDayOutput } from '@/ai/flows/skill-of-the-day';
import type { DayInTheLifeOutput } from '@/ai/flows/day-in-the-life';
import * as LucideIcons from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';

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
      staggerChildren: 0.15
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
  
  if (isLoading) {
    return (
      <Card className="shadow-sm hover:shadow-md transition-shadow">
        <CardHeader>
          <div className="flex items-center gap-4">
             <Skeleton className="h-12 w-12 rounded-xl" />
             <div className='space-y-2'>
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-52" />
             </div>
          </div>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-6 w-full" />
        </CardContent>
      </Card>
    )
  }

  if (!skill) return null;

  const Icon = (LucideIcons as any)[skill.icon] || Lightbulb;

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-transparent shadow-sm hover:shadow-md transition-shadow">
       <CardHeader>
        <div className="flex items-center gap-4">
           <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="h-6 w-6" />
          </div>
          <div>
            <CardTitle className="text-xl">Skill of the Day: {skill.skillName}</CardTitle>
            <CardDescription>A daily dose of knowledge to keep you sharp.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{skill.description}</p>
      </CardContent>
    </Card>
  );
}

function DayInTheLife() {
  const [story, setStory] = useState<DayInTheLifeOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadStory() {
      setIsLoading(true);
      const response = await fetchDayInTheLife({ jobTitle: 'Software Developer', degree: 'B.Tech in CS' });
      if (response.success && response.data) {
        setStory(response.data);
      } else {
        console.error(response.error);
      }
      setIsLoading(false);
    }
    loadStory();
  }, []);

  if (isLoading) {
    return (
      <Card className="shadow-sm hover:shadow-md transition-shadow">
        <CardHeader>
           <div className="flex items-center gap-4">
             <Skeleton className="h-12 w-12 rounded-xl" />
             <div className='space-y-2'>
                <Skeleton className="h-5 w-48" />
                <Skeleton className="h-4 w-32" />
             </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
        </CardContent>
      </Card>
    );
  }

  if (!story) return null;

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-center gap-4">
           <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-accent-foreground">
              <Briefcase className="h-6 w-6" />
          </div>
          <div>
            <CardTitle className="text-xl">A Day in the Life of a Software Developer</CardTitle>
            <CardDescription>Get a glimpse into a real-world career.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground italic leading-relaxed">"{story.story}"</p>
      </CardContent>
       <CardFooter>
          <Button variant="outline" asChild>
              <Link href="/dashboard/career-paths">
                Explore More Careers
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
          </Button>
      </CardFooter>
    </Card>
  )
}

const mainFeatures = [
    {
        title: "Get Course & Career Recommendations",
        description: "Answer a few questions to find the perfect stream, college, or career path tailored to you.",
        href: "/dashboard/recommendations",
        icon: GraduationCap,
        cta: "Start an Assessment"
    },
    {
        title: "Create an AI-Powered Study Plan",
        description: "Get a personalized timeline for any academic goal, from exam prep to college applications.",
        href: "/dashboard/roadmap",
        icon: CalendarCheck,
        cta: "Generate a Roadmap"
    },
    {
        title: "Explore Colleges & Career Paths",
        description: "Search our directory of colleges and discover detailed information about different career options.",
        href: "/dashboard/colleges",
        icon: School,
        cta: "Start Exploring"
    }
]

export default function DashboardPage() {
    const [quote, setQuote] = useState('');

    useEffect(() => {
        setQuote(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);
    }, []);

  return (
    <div className="space-y-8">
      <motion.header 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
        >
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Welcome back, Student!</h1>
        <p className="text-muted-foreground mt-2 flex items-center gap-2">
            <Quote className="h-4 w-4" />
            <em>{quote}</em>
        </p>
      </motion.header>

      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.div className="lg:col-span-2 space-y-6" variants={itemVariants}>
            <Card className='shadow-lg'>
                <CardHeader>
                    <CardTitle>Your Guidify Tools</CardTitle>
                    <CardDescription>Everything you need to plan your academic and career journey.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   {mainFeatures.map(feature => (
                        <motion.div 
                          key={feature.title} 
                          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-lg border bg-background hover:bg-secondary/80 transition-colors"
                          whileHover={{ y: -2 }}
                        >
                           <div className="flex items-center gap-4">
                             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <div className="max-w-lg">
                                <p className="font-semibold">{feature.title}</p>
                                <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </div>
                           </div>
                           <Button asChild variant="secondary" className='w-full sm:w-auto'>
                             <Link href={feature.href}>{feature.cta}</Link>
                           </Button>
                        </motion.div>
                   ))}
                </CardContent>
            </Card>
        </motion.div>

        <motion.div className="space-y-6" variants={itemVariants}>
            <SkillOfTheDay />
            <DayInTheLife />
        </motion.div>
        
      </motion.div>
    </div>
  );
}
