import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, GraduationCap, Map, BookOpen, CalendarDays } from 'lucide-react';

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

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Welcome to your Dashboard</h1>
        <p className="text-muted-foreground">Here&apos;s a quick overview of your journey with Guidify.</p>
      </header>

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
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent">
                <CalendarDays className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="text-xl">Timeline Tracker</CardTitle>
              <CardDescription>Stay updated with important admission dates and scholarship deadlines.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
           <p className="text-sm text-muted-foreground mb-4">You have 3 upcoming deadlines this month. View your personalized timeline to stay on track.</p>
            <Button variant="outline" asChild>
                <Link href="/dashboard/timeline">
                  View Timeline
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
