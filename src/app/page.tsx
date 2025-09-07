
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/ui/logo';
import { ArrowRight, BookOpen, Compass, GraduationCap, School, Users, Palette } from 'lucide-react';
import { ThemeToggle, ThemeCustomizer } from '@/components/ui/theme-provider';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";


const features = [
  {
    icon: Compass,
    title: 'Personalized Guidance',
    description: 'Our AI-powered assessments help you discover the perfect stream, college, and career path based on your unique strengths and interests.',
  },
  {
    icon: School,
    title: 'College & Career Explorer',
    description: 'Access a comprehensive directory of colleges and explore detailed career paths, from required degrees to job prospects.',
  },
  {
    icon: BookOpen,
    title: 'AI-Powered Study Tools',
    description: 'Generate flashcards, get study material suggestions, and create personalized roadmaps to achieve your academic goals.',
  },
  {
    icon: Users,
    title: 'Connect & Grow',
    description: 'Find mentors in your desired field and connect with study buddies to collaborate and learn together.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 },
};


export default function WelcomePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 flex h-20 items-center justify-between border-b bg-background/80 px-4 md:px-8 backdrop-blur-sm">
        <Logo />
        <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-2"
        >
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
               <Button variant="ghost" size="icon" aria-label="Customize theme">
                  <Palette className="h-6 w-6" />
               </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
               <ThemeCustomizer />
            </DropdownMenuContent>
          </DropdownMenu>

          <ThemeToggle />
          <Button variant="ghost" asChild className="transition-all hover:shadow-[0_0_15px_hsl(var(--primary-hsl))]">
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild className="transition-all hover:shadow-[0_0_15px_hsl(var(--primary-hsl))]">
            <Link href="/signup">Get Started</Link>
          </Button>
        </motion.div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[70vh] md:h-[80vh] flex items-center justify-center text-center px-4">
           <div className="absolute inset-0 z-0 bg-gradient-to-br from-[var(--gradient-from)] via-[var(--gradient-via)] to-[var(--gradient-to)]" />
           <div className="absolute inset-0 z-10 bg-background/30 dark:bg-black/30" />
           <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="relative z-20 space-y-6"
           >
              <motion.h1 
                variants={itemVariants}
                className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white"
              >
                Your Personal Guide to a Brighter Future
              </motion.h1>
              <motion.p 
                variants={itemVariants}
                className="max-w-3xl mx-auto text-lg md:text-xl text-white/90"
              >
                Guidify combines AI-powered tools and comprehensive resources to help you navigate your academic and career journey with confidence.
              </motion.p>
              <motion.div variants={itemVariants}>
                <Button size="lg" asChild>
                  <Link href="/signup">
                    Start Your Journey for Free <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </motion.div>
           </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 md:py-24 px-4 bg-secondary/50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Everything You Need to Succeed</h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                From personalized recommendations to powerful study tools, Guidify has you covered.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="text-center shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full bg-card">
                    <CardHeader>
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <feature.icon className="h-8 w-8" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                      <CardDescription className="mt-2">{feature.description}</CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

       {/* Footer */}
      <footer className="py-8 border-t bg-muted/40">
        <div className="container mx-auto text-center text-muted-foreground flex flex-col sm:flex-row justify-between items-center gap-4">
           <Logo />
          <p className="text-sm">&copy; {new Date().getFullYear()} Guidify. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
