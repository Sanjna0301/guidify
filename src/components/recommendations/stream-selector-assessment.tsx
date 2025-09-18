'use client';

import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { getStreamRecommendations } from '@/app/actions';
import type { StreamRecommendationOutput, StreamRecommendationInput } from '@/ai/schemas/recommendation-schemas';
import { useRouter } from 'next/navigation';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/lib/firebase';

import { Button } from '@/components/ui/button';
import { CardContent, CardFooter, Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Loader2, Sparkles, ArrowLeft, ArrowRight, BookOpen, BarChart, FileText, CheckCircle, BrainCircuit, Goal, UserCircle, CalendarCheck, RefreshCw, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';

const likertOptions = ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'];

const questions = {
  interests: [
    { id: 'I1', q: 'I enjoy working with my hands to build or repair things.' },
    { id: 'I2', q: 'I am fascinated by scientific discoveries and theories.' },
    { id: 'I3', q: 'I like to express myself through art, music, or writing.' },
    { id: 'I4', q: 'I am interested in understanding how businesses and markets work.' },
    { id: 'I5', q: 'I find it rewarding to help or teach others.' },
  ],
  aptitude: [
    { id: 'A1', q: 'I am good at solving complex logical puzzles.' },
    { id: 'A2', q: 'I can easily spot patterns and trends in data.' },
    { id: 'A3', q: 'I am a persuasive speaker and can argue a point effectively.' },
    { id: 'A4', q: 'I have strong analytical skills.' },
    { id: 'A5', q: 'I am comfortable with abstract and theoretical concepts.' },
  ],
  personality: [
    { id: 'P1', q: 'I prefer having a clear plan and structure for my tasks.' },
    { id: 'P2', q: 'I am naturally curious and enjoy exploring new ideas.' },
    { id: 'P3', q: 'I prefer working in a team rather than by myself.' },
    { id: 'P4', q: 'I am a practical and down-to-earth person.' },
    { id: 'P5', q: 'I am often the one to take charge in a group situation.' },
  ],
};

const allQuestions = [
    ...questions.interests,
    ...questions.aptitude,
    ...questions.personality,
];

const formSchema = z.object(
    Object.fromEntries(allQuestions.map(q => [q.id, z.string({ required_error: 'Please select an answer.' })]))
);

type FormData = z.infer<typeof formSchema>;

const steps = [
  { id: 'interests', title: 'Your Interests', icon: Sparkles },
  { id: 'aptitude', title: 'Your Aptitude', icon: BrainCircuit },
  { id: 'personality', title: 'Your Personality', icon: UserCircle },
];

function ResultsDisplay({ data, onReset }: { data: StreamRecommendationOutput, onReset: () => void }) {
    const router = useRouter();

    const chartData = [
        { subject: 'Science', score: data.scores.science, fullMark: 100 },
        { subject: 'Commerce', score: data.scores.commerce, fullMark: 100 },
        { subject: 'Arts', score: data.scores.arts, fullMark: 100 },
    ];
    const {primaryRecommendation: primary, secondaryRecommendation: secondary } = data;

    const handleGenerateRoadmap = () => {
      const goal = `Prepare for ${primary.stream} stream in 11th and 12th grade.`;
      router.push(`/dashboard/roadmap?goal=${encodeURIComponent(goal)}`);
    }

    const handleDownload = () => {
        let reportContent = `
# Stream Recommendation Report

## Your Assessment Profile
- Science Score: ${data.scores.science}/100
- Commerce Score: ${data.scores.commerce}/100
- Arts Score: ${data.scores.arts}/100

---

## Top Recommendation: ${data.primaryRecommendation.stream}
${data.primaryRecommendation.reasoning}

### Suggested Subjects
${data.primaryRecommendation.suggestedSubjects.map(s => `- ${s}`).join('\n')}

### Potential Careers
${data.primaryRecommendation.potentialCareers.map(c => `- ${c}`).join('\n')}

---
`;
        if (data.secondaryRecommendation) {
            reportContent += `
## Alternative Option: ${data.secondaryRecommendation.stream}
${data.secondaryRecommendation.reasoning}

---
`;
        }
        reportContent += `
## Your Actionable Next Steps
${data.actionableNextSteps.map(step => `- ${step}`).join('\n')}
`;
        const blob = new Blob([reportContent.trim()], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Guidify_Stream_Report.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <CardContent className="p-6">
             <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
            >
                <div className="text-center">
                    <h3 className="text-2xl font-bold flex items-center justify-center gap-2">
                        <Sparkles className="h-6 w-6 text-primary" />
                        Your Personalized Stream Recommendations
                    </h3>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-center">
                    <Card className="shadow-md">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><BarChart className="text-accent" />Your Assessment Profile</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <ResponsiveContainer width="100%" height={300}>
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                                <PolarGrid />
                                <PolarAngleAxis dataKey="subject" />
                                <PolarRadiusAxis angle={30} domain={[0, 100]}/>
                                <Radar name="Your Score" dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} />
                                <Legend />
                                </RadarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    <div className="space-y-4">
                        <Card className="bg-primary/5 shadow-md">
                           <CardHeader>
                               <CardTitle className="text-xl">Top Recommendation: {primary.stream}</CardTitle>
                           </CardHeader>
                           <CardContent>
                               <p className="text-muted-foreground">{primary.reasoning}</p>
                           </CardContent>
                        </Card>
                        {secondary && (
                             <Card className="shadow-md">
                               <CardHeader>
                                   <CardTitle className="text-lg">Alternative Option: {secondary.stream}</CardTitle>
                               </CardHeader>
                               <CardContent>
                                   <p className="text-muted-foreground text-sm">{secondary.reasoning}</p>
                               </CardContent>
                            </Card>
                        )}
                    </div>
                </div>

                <Accordion type="single" collapsible defaultValue="item-1">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-semibold">In-Depth Report for {primary.stream}</AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                             <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2"><FileText className="text-accent" />Suggested Subjects</h4>
                                <ul className="list-disc list-inside space-y-1 pl-2">
                                {primary.suggestedSubjects.map(s => <li key={s}>{s}</li>)}
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2"><Goal className="text-accent" />Potential Careers</h4>
                                <ul className="list-disc list-inside space-y-1 pl-2">
                                {primary.potentialCareers.map(c => <li key={c}>{c}</li>)}
                                </ul>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-semibold">Your Actionable Next Steps</AccordionTrigger>
                        <AccordionContent className="space-y-2 pt-4">
                           <ul className="list-decimal list-inside space-y-2 pl-2">
                            {data.actionableNextSteps.map(step => (
                                <li key={step} className="flex items-start gap-2">
                                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                                    <span>{step}</span>
                                </li>
                            ))}
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>


                <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 shadow-md">
                    <CardHeader>
                         <CardTitle className="flex items-center gap-2"><CalendarCheck className="text-primary"/>Your Next Step</CardTitle>
                        <CardDescription>Ready to plan your studies? Let our AI build a personalized roadmap to help you excel in the {primary.stream} stream.</CardDescription>
                    </CardHeader>
                    <CardFooter>
                        <Button onClick={handleGenerateRoadmap} className="w-full md:w-auto">
                            <Sparkles className="mr-2 h-4 w-4" />
                            Generate My 2-Year Roadmap
                        </Button>
                    </CardFooter>
                </Card>

                <div className="text-center pt-4 flex flex-wrap justify-center gap-4">
                    <Button onClick={onReset} variant="outline">
                        <RefreshCw className="mr-2 h-4 w-4"/>
                        Take Assessment Again
                    </Button>
                     <Button onClick={handleDownload} variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Download Report
                    </Button>
                </div>
            </motion.div>
        </CardContent>
    );
}


export function StreamSelectorAssessment({ results, onComplete, onReset }: { results: any, onComplete: (data: any) => void, onReset: () => void }) {
    const [currentStep, setCurrentStep] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    const [user] = useAuthState(auth);

    const methods = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const { trigger, handleSubmit } = methods;

    const handleNext = async () => {
        const stepId = steps[currentStep].id as keyof typeof questions;
        const fieldIds = questions[stepId].map(q => q.id) as (keyof FormData)[];
        const output = await trigger(fieldIds, { shouldFocus: true });
        if (!output) return;

        if (currentStep < steps.length - 1) {
            setCurrentStep((prev) => prev + 1);
        } else {
            await handleSubmit(processForm)();
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) {
            setCurrentStep((prev) => prev - 1);
        }
    };

    const processForm = async (data: FormData) => {
        if (!user) {
            toast({
                variant: "destructive",
                title: "Not Authenticated",
                description: "You must be logged in to complete an assessment.",
            });
            return;
        }
        setIsLoading(true);
        
        const formatAnswers = (keys: any[]) => keys.map(q => ({ question: q.q, answer: data[q.id as keyof FormData]}));

        const input: StreamRecommendationInput = {
            interests: formatAnswers(questions.interests),
            aptitude: formatAnswers(questions.aptitude),
            personality: formatAnswers(questions.personality),
            // These are no longer in the form, so we pass empty arrays.
            learningStyle: [],
            careerPreferences: [],
        }

        const response = await getStreamRecommendations(user.uid, input);
        setIsLoading(false);

        if (response.success && response.data) {
            onComplete(response.data);
        } else {
            toast({
                variant: "destructive",
                title: "An error occurred",
                description: response.error || "Could not get recommendations. Please try again.",
            });
        }
    };
     
    if (isLoading) {
        return (
        <div className="flex flex-col items-center justify-center p-12 gap-4 min-h-[400px]">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-lg text-muted-foreground">Our AI is analyzing your profile...</p>
            <p className="text-sm text-muted-foreground">This may take a moment.</p>
        </div>
        );
    }

    if (results) {
        return <ResultsDisplay data={results} onReset={onReset} />;
    }

    return (
        <FormProvider {...methods}>
            <form>
                <CardContent className="p-6 space-y-6 min-h-[400px]">
                    <div className="relative h-2 w-full bg-muted rounded-full overflow-hidden">
                        <motion.div
                        className="absolute top-0 left-0 h-full bg-primary"
                        initial={{ width: `${(currentStep / steps.length) * 100}%` }}
                        animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                        transition={{ ease: "easeInOut", duration: 0.5 }}
                        />
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="text-center mb-6">
                                <div className="flex items-center justify-center gap-2 text-xl font-semibold">
                                    {React.createElement(steps[currentStep].icon, { className: "h-6 w-6 text-primary"})}
                                    <span>{steps[currentStep].title}</span>
                                </div>
                                <p className="text-muted-foreground text-sm">Question {currentStep * 5 + 1} to {(currentStep + 1) * 5}</p>
                            </div>

                            <div className="space-y-8">
                            {(questions[steps[currentStep].id as keyof typeof questions]).map(q => (
                                <FormField
                                    key={q.id}
                                    control={methods.control}
                                    name={q.id as keyof FormData}
                                    render={({ field }) => (
                                        <FormItem className="space-y-3">
                                            <FormLabel className="text-base font-semibold">{q.q}</FormLabel>
                                            <FormControl>
                                                <RadioGroup
                                                onValueChange={field.onChange}
                                                defaultValue={field.value}
                                                className="flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-4 md:justify-center pt-2"
                                                >
                                                {likertOptions.map(option => (
                                                     <FormItem key={option} className="flex items-center space-x-2 space-y-0">
                                                        <FormControl>
                                                            <RadioGroupItem value={option} id={`${q.id}-${option}`} />
                                                        </FormControl>
                                                        <FormLabel htmlFor={`${q.id}-${option}`} className="font-normal text-sm cursor-pointer">{option}</FormLabel>
                                                    </FormItem>
                                                ))}
                                                </RadioGroup>
                                            </FormControl>
                                            <FormMessage className="text-center"/>
                                        </FormItem>
                                    )}
                                />
                            ))}
                           </div>
                        </motion.div>
                    </AnimatePresence>
                </CardContent>
                <CardFooter className="flex justify-between border-t pt-6">
                    <Button type="button" variant="outline" onClick={handlePrev} disabled={currentStep === 0}>
                        <ArrowLeft/> Back
                    </Button>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button type="button" onClick={handleNext}>
                            {currentStep === steps.length - 1 ? 'Get Recommendations' : 'Next'}
                            {currentStep === steps.length - 1 ? <Sparkles className="ml-2 h-4 w-4" /> : <ArrowRight className="ml-2 h-4 w-4" />}
                        </Button>
                    </motion.div>
                </CardFooter>
            </form>
        </FormProvider>
    );
}

    