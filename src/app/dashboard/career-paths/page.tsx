'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { careerPaths } from "@/lib/data";
import { fetchDayInTheLife } from '@/app/actions';
import { Briefcase, Building, University, Sparkles, Loader2 } from "lucide-react";
import { useToast } from '@/hooks/use-toast';
import { useCareerReadiness } from '@/hooks/use-career-readiness';

export default function CareerPathsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [story, setStory] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();
  const { completeTask } = useCareerReadiness();

  useEffect(() => {
    // Mark the task as completed when the user visits the page
    completeTask('exploreCareerPath');
  }, [completeTask]);


  const handleShowStory = async (jobTitle: string, degree: string) => {
    setSelectedJob(jobTitle);
    setIsLoading(true);
    setStory(null);
    setDialogOpen(true);
    
    const response = await fetchDayInTheLife({ jobTitle, degree });
    setIsLoading(false);

    if (response.success && response.data) {
      setStory(response.data.story);
    } else {
      setDialogOpen(false);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: response.error || "Could not fetch the story. Please try again.",
      });
    }
  };

  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">Course-to-Career Path Mapping</h1>
        <p className="text-muted-foreground">Explore what each degree offers and where it can lead you.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        {careerPaths.map((path) => (
          <Card key={path.degree} className="shadow-sm hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl flex items-center gap-2">
                      <path.icon className="h-6 w-6 text-primary" />
                      {path.degree}
                    </CardTitle>
                    <CardDescription className="mt-2">{path.description}</CardDescription>
                  </div>
              </div>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="industries">
                  <AccordionTrigger className="font-semibold"><Building className="mr-2 h-4 w-4"/>Industries</AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc space-y-1 pl-5">
                      {path.details.industries.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="jobs">
                  <AccordionTrigger className="font-semibold"><Briefcase className="mr-2 h-4 w-4"/>Potential Jobs</AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-2 pl-2">
                      {path.details.jobs.map((item) => (
                        <li key={item} className="flex items-center justify-between">
                          <span>{item}</span>
                          <Button variant="outline" size="sm" onClick={() => handleShowStory(item, path.degree)}>
                              <Sparkles className="mr-2 h-4 w-4"/>
                              Day in the Life
                          </Button>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="higher-education">
                  <AccordionTrigger className="font-semibold"><University className="mr-2 h-4 w-4"/>Higher Education</AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc space-y-1 pl-5">
                      {path.details.higherEducation.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-primary"/>
                A Day in the Life of a {selectedJob}
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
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
    </div>
  );
}
