
'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Microscope, GraduationCap, PenTool, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

const assessmentOptions = [
  {
    title: 'Stream Selector (For 10th Grade)',
    description: 'Just finished 10th grade? This test will help you choose the right academic stream (Science, Commerce, or Arts) for your +1 and +2 years based on your interests and aptitude.',
    href: '/dashboard/recommendations/stream-selector',
    icon: Microscope,
    cta: 'Start Stream Assessment',
  },
  {
    title: 'Career & College Selector (For 12th Grade)',
    description: 'Ready for college? This assessment will recommend specific degrees, diplomas, and career paths that align with your skills, goals, and aspirations.',
    href: '/dashboard/recommendations/career-college-selector',
    icon: GraduationCap,
    cta: 'Start Career Assessment',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export default function RecommendationsPage() {
  return (
    <div className="max-w-5xl mx-auto">
       <div className="text-center mb-12">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Lightbulb className="h-8 w-8" />
            </div>
          <h1 className="text-3xl md:text-4xl font-bold">Career & Course Recommendations</h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the right assessment for your academic stage to get personalized guidance for your future.
          </p>
        </div>

      <motion.div 
        className="grid gap-8 md:grid-cols-2"
        variants={containerVariants}
        initial="hidden"
        animate="show"
        >
        {assessmentOptions.map((option) => (
          <motion.div key={option.title} variants={itemVariants}>
            <Card className="flex flex-col h-full shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <CardHeader>
                    <div className="flex items-center gap-4">
                         <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                            <option.icon className="h-6 w-6" />
                        </div>
                        <div>
                             <CardTitle className="text-2xl">{option.title}</CardTitle>
                        </div>
                    </div>
                </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-base">{option.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full text-lg py-6">
                  <Link href={option.href}>
                    {option.cta}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
