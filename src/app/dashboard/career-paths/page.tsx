
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from '@/components/ui/badge';
import { streams, post12thPaths } from "@/lib/data";
import { BookOpen, Trophy, Microscope, Briefcase, Palette, ArrowUpRight, ExternalLink } from "lucide-react";
import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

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
        <div className="space-y-8">
            <Card className="shadow-md">
                <CardHeader>
                     <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-green-600 flex-shrink-0">
                            <Microscope className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl text-green-700 dark:text-green-400">Courses after 12th for Science Students</CardTitle>
                            <CardDescription>Explore engineering, medical, and pure science degrees.</CardDescription>
                        </div>
                     </div>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible defaultValue="item-1">
                        <AccordionItem value="item-1">
                            <AccordionTrigger className="text-lg font-semibold">Popular Courses</AccordionTrigger>
                            <AccordionContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
                                {post12thPaths.science.courses.map(course => (
                                    <Card key={course.name} className="p-4 flex flex-col justify-between">
                                       <div>
                                            <Link href={course.link} target="_blank" className="font-semibold hover:underline flex items-center justify-between">
                                                {course.name}
                                                <ExternalLink className="h-4 w-4 text-muted-foreground" />
                                            </Link>
                                            {course.specializations && (
                                                <div className="mt-2 flex flex-wrap gap-1">
                                                    {course.specializations.map(spec => (
                                                        <Badge key={spec} variant="outline" className="text-xs">{spec}</Badge>
                                                    ))}
                                                </div>
                                            )}
                                       </div>
                                    </Card>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                             <AccordionTrigger className="text-lg font-semibold">Stream-Specific Entrance Exams</AccordionTrigger>
                             <AccordionContent className="pt-4 space-y-4">
                                {post12thPaths.science.exams.map(exam => (
                                    <div key={exam.name} className="p-3 rounded-md bg-muted/50 flex justify-between items-center">
                                        <div>
                                            <h4 className="font-semibold">{exam.name}</h4>
                                            <p className="text-sm text-muted-foreground">{exam.description}</p>
                                        </div>
                                        <Button asChild size="sm" variant="ghost">
                                             <Link href={exam.link} target="_blank">
                                                <ExternalLink className="h-4 w-4" />
                                                <span className="sr-only">Learn More</span>
                                            </Link>
                                        </Button>
                                    </div>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>

            <Card className="shadow-md">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 flex-shrink-0">
                            <Briefcase className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl text-blue-700 dark:text-blue-400">Courses after 12th for Commerce Students</CardTitle>
                            <CardDescription>Discover degrees in finance, accounting, and business management.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible defaultValue="item-1">
                        <AccordionItem value="item-1">
                            <AccordionTrigger className="text-lg font-semibold">Popular Courses</AccordionTrigger>
                             <AccordionContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
                                {post12thPaths.commerce.courses.map(course => (
                                     <Card key={course.name} className="p-4 flex flex-col justify-between">
                                       <div>
                                            <Link href={course.link} target="_blank" className="font-semibold hover:underline flex items-center justify-between">
                                                {course.name}
                                                <ExternalLink className="h-4 w-4 text-muted-foreground" />
                                            </Link>
                                            {course.specializations && (
                                                <div className="mt-2 flex flex-wrap gap-1">
                                                    {course.specializations.map(spec => (
                                                        <Badge key={spec} variant="outline" className="text-xs">{spec}</Badge>
                                                    ))}
                                                </div>
                                            )}
                                       </div>
                                    </Card>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                             <AccordionTrigger className="text-lg font-semibold">Stream-Specific Entrance Exams</AccordionTrigger>
                            <AccordionContent className="pt-4 space-y-4">
                                {post12thPaths.commerce.exams.map(exam => (
                                    <div key={exam.name} className="p-3 rounded-md bg-muted/50 flex justify-between items-center">
                                        <div>
                                            <h4 className="font-semibold">{exam.name}</h4>
                                            <p className="text-sm text-muted-foreground">{exam.description}</p>
                                        </div>
                                         <Button asChild size="sm" variant="ghost">
                                             <Link href={exam.link} target="_blank">
                                                <ExternalLink className="h-4 w-4" />
                                                <span className="sr-only">Learn More</span>
                                            </Link>
                                        </Button>
                                    </div>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>

             <Card className="shadow-md">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-600 flex-shrink-0">
                            <Palette className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl text-orange-700 dark:text-orange-400">Courses after 12th for Arts Students</CardTitle>
                            <CardDescription>Explore diverse careers in humanities, design, media, and hospitality.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible defaultValue="item-1">
                        <AccordionItem value="item-1">
                            <AccordionTrigger className="text-lg font-semibold">Popular Courses</AccordionTrigger>
                             <AccordionContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
                                {post12thPaths.arts.courses.map(course => (
                                     <Card key={course.name} className="p-4 flex flex-col justify-between">
                                       <div>
                                            <Link href={course.link} target="_blank" className="font-semibold hover:underline flex items-center justify-between">
                                                {course.name}
                                                <ExternalLink className="h-4 w-4 text-muted-foreground" />
                                            </Link>
                                            {course.specializations && (
                                                <div className="mt-2 flex flex-wrap gap-1">
                                                    {course.specializations.map(spec => (
                                                        <Badge key={spec} variant="outline" className="text-xs">{spec}</Badge>
                                                    ))}
                                                </div>
                                            )}
                                       </div>
                                    </Card>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                             <AccordionTrigger className="text-lg font-semibold">Stream-Specific Entrance Exams</AccordionTrigger>
                            <AccordionContent className="pt-4 space-y-4">
                                {post12thPaths.arts.exams.map(exam => (
                                     <div key={exam.name} className="p-3 rounded-md bg-muted/50 flex justify-between items-center">
                                        <div>
                                            <h4 className="font-semibold">{exam.name}</h4>
                                            <p className="text-sm text-muted-foreground">{exam.description}</p>
                                        </div>
                                         <Button asChild size="sm" variant="ghost">
                                             <Link href={exam.link} target="_blank">
                                                <ExternalLink className="h-4 w-4" />
                                                <span className="sr-only">Learn More</span>
                                            </Link>
                                        </Button>
                                    </div>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>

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

    