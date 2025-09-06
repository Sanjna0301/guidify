import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { careerPaths } from "@/lib/data";
import { Briefcase, Building, University } from "lucide-react";

export default function CareerPathsPage() {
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
                      {path.details.industries.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="jobs">
                  <AccordionTrigger className="font-semibold"><Briefcase className="mr-2 h-4 w-4"/>Potential Jobs</AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc space-y-1 pl-5">
                      {path.details.jobs.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="higher-education">
                  <AccordionTrigger className="font-semibold"><University className="mr-2 h-4 w-4"/>Higher Education</AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc space-y-1 pl-5">
                      {path.details.higherEducation.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
