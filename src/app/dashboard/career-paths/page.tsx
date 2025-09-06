'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { streams, careerPaths, type CareerPath } from "@/lib/data";
import { fetchDayInTheLife } from '@/app/actions';
import { Briefcase, Building, University, Sparkles, Loader2, BookOpen, Trophy, School, DollarSign, Goal } from "lucide-react";
import { useToast } from '@/hooks/use-toast';

function DayInTheLifeDialog({ jobTitle, degree, children }: { jobTitle: string, degree: string, children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const [story, setStory] = useState<string | null>(null);
  const { toast } = useToast();

  const handleShowStory = async () => {
    setIsLoading(true);
    setStory(null);
    
    const response = await fetchDayInTheLife({ jobTitle, degree });
    setIsLoading(false);

    if (response.success && response.data) {
      setStory(response.data.story);
    } else {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: response.error || "Could not fetch the story. Please try again.",
      });
    }
  };

  return (
    <Dialog onOpenChange={(open) => !open && setStory(null)}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary"/>
            A Day in the Life of a {jobTitle}
          </DialogTitle>
        </DialogHeader>
        <div className="py-4">
          {!story && !isLoading && (
             <div className="flex flex-col items-center justify-center gap-4 text-center">
                 <p className="text-muted-foreground">Curious about what a {jobTitle} really does all day?</p>
                 <Button onClick={handleShowStory}>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Story with AI
                </Button>
            </div>
          )}
          {isLoading && (
            <div className="flex flex-col items-center justify-center gap-4 py-8">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p className="text-muted-foreground">Our AI is writing a story for you...</p>
            </div>
          )}
          {story && (
            <p className="text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed">{story}</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function CourseDeepDiveDialog({ path, children }: { path: CareerPath, children: React.ReactNode }) {
    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
                 <DialogHeader>
                    <DialogTitle className="text-2xl flex items-center gap-3">
                        <path.icon className="h-8 w-8 text-primary" />
                        {path.degree}
                    </DialogTitle>
                    <DialogDescription>{path.description}</DialogDescription>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                    {/* Subjects */}
                    <div>
                        <h4 className="font-semibold mb-2 text-lg flex items-center gap-2"><BookOpen className="h-5 w-5 text-accent"/>Core Subjects</h4>
                        <div className="flex flex-wrap gap-2">
                            {path.subjects.map((item) => <Badge key={item} variant="secondary">{item}</Badge>)}
                        </div>
                    </div>
                    <Separator />
                    {/* Top Colleges */}
                    <div>
                        <h4 className="font-semibold mb-2 text-lg flex items-center gap-2"><School className="h-5 w-5 text-accent"/>Top Colleges</h4>
                        <div className="flex flex-wrap gap-2">
                            {path.topColleges.map((item) => <Badge key={item} variant="outline">{item}</Badge>)}
                        </div>
                    </div>
                    <Separator />
                    {/* Potential Jobs */}
                    <div>
                        <h4 className="font-semibold mb-2 text-lg flex items-center gap-2"><Briefcase className="h-5 w-5 text-accent"/>Potential Jobs & Salaries</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {path.potentialJobs.map((item) => (
                                <Card key={item.title} className="shadow-sm">
                                    <CardContent className="p-4 flex items-center justify-between">
                                        <div>
                                            <p className="font-semibold">{item.title}</p>
                                            <p className="text-sm text-green-600 dark:text-green-400 font-medium flex items-center gap-1.5"><DollarSign className="h-4 w-4"/>{item.avgSalary}</p>
                                        </div>
                                         <DayInTheLifeDialog jobTitle={item.title} degree={path.degree}>
                                            <Button variant="ghost" size="sm">
                                                <Sparkles className="mr-2 h-4 w-4"/>
                                                Day in Life
                                            </Button>
                                        </DayInTheLifeDialog>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                    <Separator />
                    {/* Higher Education */}
                    <div>
                        <h4 className="font-semibold mb-2 text-lg flex items-center gap-2"><University className="h-5 w-5 text-accent"/>Higher Education</h4>
                        <div className="flex flex-wrap gap-2">
                            {path.higherEducation.map((item) => <Badge key={item} variant="outline">{item}</Badge>)}
                        </div>
                    </div>
                    <Separator />
                     {/* Industries */}
                    <div>
                        <h4 className="font-semibold mb-2 text-lg flex items-center gap-2"><Building className="h-5 w-5 text-accent"/>Industries</h4>
                        <div className="flex flex-wrap gap-2">
                            {path.industries.map((item) => <Badge key={item} variant="outline">{item}</Badge>)}
                        </div>
                    </div>
                    {path.governmentExams && path.governmentExams.length > 0 && (
                        <>
                            <Separator />
                            <div>
                                <h4 className="font-semibold mb-2 text-lg flex items-center gap-2"><Goal className="h-5 w-5 text-accent"/>Government Exams</h4>
                                <div className="space-y-2">
                                {path.governmentExams.map((exam) => (
                                    <div key={exam.name} className="text-sm p-2 bg-muted/50 rounded-md">
                                        <p className="font-semibold">{exam.name} <span className="text-xs font-normal text-muted-foreground">({exam.body})</span></p>
                                        <p className="text-xs text-foreground/80">{exam.eligibility}</p>
                                    </div>
                                ))}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}

function Pre12thContent() {
    return (
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
            {streams.map((stream) => (
                <Card key={stream.name} className="shadow-sm hover:shadow-lg transition-shadow flex flex-col">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                                <stream.icon className="h-6 w-6" />
                            </div>
                            <div>
                                <CardTitle className="text-xl">{stream.name}</CardTitle>
                                <CardDescription>{stream.description}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4 flex-grow">
                        <div>
                            <h4 className="font-semibold text-sm mb-2"><BookOpen className="inline mr-1.5 h-4 w-4"/>Subjects</h4>
                            <p className="text-xs text-muted-foreground mb-2">Core subjects are mandatory, choose from electives.</p>
                             <div className="flex flex-wrap gap-2">
                                {stream.subjects.core.map((s) => <Badge key={s} variant="default">{s}</Badge>)}
                                {stream.subjects.electives.map((s) => <Badge key={s} variant="secondary">{s}</Badge>)}
                            </div>
                        </div>
                         <div>
                            <h4 className="font-semibold text-sm mb-2"><Trophy className="inline mr-1.5 h-4 w-4"/>Competitive Exams</h4>
                             <p className="text-xs text-muted-foreground mb-2">Exams you can take during 11th & 12th.</p>
                             <ul className="space-y-1.5">
                                {stream.exams.map(exam => (
                                    <li key={exam.name} className="text-sm text-foreground/90">{exam.name} <span className="text-xs text-muted-foreground">({exam.body})</span></li>
                                ))}
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}

function Post12thContent() {
    return (
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
            {careerPaths.map((path) => (
                <Card key={path.degree} className="shadow-sm hover:shadow-lg transition-shadow flex flex-col">
                    <CardHeader>
                         <div className="flex items-center gap-4">
                             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                                <path.icon className="h-6 w-6" />
                            </div>
                            <CardTitle className="text-xl">{path.degree}</CardTitle>
                         </div>
                        <CardDescription className="pt-2">{path.description}</CardDescription>
                    </CardHeader>
                     <CardContent className="flex-grow">
                        <h4 className="font-semibold text-sm mb-2">Potential Jobs:</h4>
                        <div className="flex flex-wrap gap-2">
                            {path.potentialJobs.map((job) => (
                                <Badge key={job.title} variant="outline">{job.title}</Badge>
                            ))}
                        </div>
                    </CardContent>
                    <CardFooter>
                       <CourseDeepDiveDialog path={path}>
                            <Button className="w-full">
                                View Full Details
                            </Button>
                        </CourseDeepDiveDialog>
                    </CardFooter>
                </Card>
            ))}
        </div>
    )
}


export default function CareerPathsPage() {
  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">Course-to-Career Path Explorer</h1>
        <p className="text-muted-foreground">Discover academic streams, degrees, and the career opportunities they unlock.</p>
      </div>

      <Tabs defaultValue="post-12th" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-lg mx-auto">
          <TabsTrigger value="pre-12th">For 10th Grade Students</TabsTrigger>
          <TabsTrigger value="post-12th">For 12th Grade & Undergrads</TabsTrigger>
        </TabsList>
        <TabsContent value="pre-12th" className="mt-6">
          <Pre12thContent />
        </TabsContent>
        <TabsContent value="post-12th" className="mt-6">
          <Post12thContent />
        </TabsContent>
      </Tabs>
    </div>
  );
}
