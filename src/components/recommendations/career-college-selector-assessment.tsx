'use client';

import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { getCareerCollegeRecommendations } from '@/app/actions';
import type { CareerCollegeRecommendationOutput, CareerCollegeRecommendationInput } from '@/ai/schemas/recommendation-schemas';
import { useRouter } from 'next/navigation';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/lib/firebase';

import { Button } from '@/components/ui/button';
import { CardContent, CardFooter, Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Loader2, Sparkles, ArrowLeft, ArrowRight, BookOpen, BarChart, CheckCircle, BrainCircuit, Goal, Briefcase, TrendingUp, CalendarCheck, RefreshCw, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const likertOptions = ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'];

const questions = {
  academicInterests: [
    { id: 'AI1', q: 'I am excited by the prospect of creating new technologies (like apps, robots, or machines).' },
    { id: 'AI2', q: 'I enjoy studying how the human body works and learning about medical treatments.' },
    { id: 'AI3', q: 'I am fascinated by financial markets, economic policies, and how businesses operate.' },
    { id: 'AI4', q: 'I am drawn to subjects like history, literature, philosophy, and social issues.' },
    { id: 'AI5', q: 'I prefer learning practical, hands-on skills that lead directly to a specific job.' },
  ],
  skillsAssessment: [
    { id: 'SA1', q: 'I am confident in my ability to solve complex mathematical or logical problems.' },
    { id: 'SA2', q: 'I am empathetic and good at understanding and helping people with their problems.' },
    { id: 'SA3', q: 'I have strong communication and leadership skills.' },
    { id: 'SA4', q: 'I am highly creative and enjoy expressing myself through visual arts, music, or writing.' },
    { id: 'SA5', q: 'I am very organized and detail-oriented in my work.' },
  ],
  workEnvironment: [
    { id: 'WE1', q: 'I prefer a structured environment with clear tasks and responsibilities.' },
    { id: 'WE2', q: 'I thrive in fast-paced, innovative environments where I can tackle new challenges.' },
    { id: 'WE3', q: 'I want a job where I can directly interact with and help people on a daily basis.' },
    { id: 'WE4', q: 'I value autonomy and the freedom to manage my own projects and schedule.' },
    { id: 'WE5', q: 'My ideal workplace is collaborative, with a strong emphasis on teamwork.' },
  ],
  futureAspirations: [
    { id: 'FA1', q: 'Earning a high salary is one of my most important career goals.' },
    { id: 'FA2', q: 'I am passionate about research and would consider pursuing a Ph.D.' },
    { id: 'FA3', q: 'I am motivated by making a tangible, positive impact on society.' },
    { id: 'FA4', q: 'I am interested in starting my own business one day.' },
    { id: 'FA5', q: 'I value job security and stability over taking big career risks.' },
  ],
};

const allQuestions = [
    ...questions.academicInterests,
    ...questions.skillsAssessment,
    ...questions.workEnvironment,
    ...questions.futureAspirations,
];

const formSchema = z.object(
    Object.fromEntries(allQuestions.map(q => [q.id, z.string({ required_error: 'Please select an answer.' })]))
);

type FormData = z.infer<typeof formSchema>;

const steps = [
  { id: 'academicInterests', title: 'Academic Interests', icon: BookOpen },
  { id: 'skillsAssessment', title: 'Skills Assessment', icon: BrainCircuit },
  { id: 'workEnvironment', title: 'Work Environment', icon: Briefcase },
  { id: 'futureAspirations', title: 'Future Aspirations', icon: TrendingUp },
];

function ResultsDisplay({ data, onReset }: { data: CareerCollegeRecommendationOutput, onReset: () => void }) {
    const router = useRouter();
    const chartData = [
        { subject: 'Tech', score: data.scores.technology, fullMark: 100 },
        { subject: 'Business', score: data.scores.business, fullMark: 100 },
        { subject: 'Humanities', score: data.scores.humanities, fullMark: 100 },
        { subject: 'Healthcare', score: data.scores.healthcare, fullMark: 100 },
        { subject: 'Vocational', score: data.scores.vocational, fullMark: 100 },
    ];

    const handleGenerateRoadmap = () => {
        const topRec = data.recommendations[0];
        if (!topRec) return;
        const goal = `Prepare for ${topRec.name}`;
        router.push(`/dashboard/roadmap?goal=${encodeURIComponent(goal)}`);
    }

    const handleDownload = () => {
        let reportContent = `
# Career & College Recommendation Report

## Your Assessment Profile
- Technology/Engineering Score: ${data.scores.technology}/100
- Business/Commerce Score: ${data.scores.business}/100
- Arts/Humanities Score: ${data.scores.humanities}/100
- Healthcare/Medical Score: ${data.scores.healthcare}/100
- Vocational/Skill-based Score: ${data.scores.vocational}/100

---

## Top Recommendations
`;
        data.recommendations.forEach((rec, index) => {
            reportContent += `
### Recommendation #${index + 1}: ${rec.name} (${rec.type})
${rec.reasoning}

**Potential Careers:**
${rec.potentialCareers.map(c => `- ${c}`).join('\n')}

`;
        });

        reportContent += `
---

## Your Actionable Next Steps
${data.actionableNextSteps.map(step => `- ${step}`).join('\n')}
`;
        const blob = new Blob([reportContent.trim()], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Guidify_Career_College_Report.txt';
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
                        Your Personalized Career & College Report
                    </h3>
                </div>
                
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
                    <h3 className="text-xl font-bold text-center">Top Recommendations</h3>
                    {data.recommendations.map((rec, index) => (
                         <Card key={index} className="shadow-sm">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <CardTitle className="text-lg">{rec.name}</CardTitle>
                                    <Badge variant="secondary">{rec.type}</Badge>
                                </div>
                            </CardHeader>
                             <CardContent className="space-y-4">
                                <p className="text-muted-foreground text-sm">{rec.reasoning}</p>
                                <div>
                                    <h4 className="font-semibold text-sm mb-2">Potential Careers:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {rec.potentialCareers.map(career => (
                                            <Badge key={career} variant="outline">{career}</Badge>
                                        ))}
                                    </div>
                                </div>
                             </CardContent>
                         </Card>
                    ))}
                </div>


                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <CheckCircle className="text-green-500"/>
                            Your Actionable Next Steps
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                       <ul className="list-decimal list-inside space-y-2">
                        {data.actionableNextSteps.map(step => <li key={step}>{step}</li>)}
                        </ul>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 shadow-md">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><CalendarCheck className="text-primary"/>Your Next Step</CardTitle>
                        <CardDescription>Ready to plan for college? Let our AI build a personalized roadmap to help you prepare for admission to your top recommended course.</CardDescription>
                    </CardHeader>
                    <CardFooter>
                         <Button onClick={handleGenerateRoadmap} className="w-full md:w-auto" disabled={!data.recommendations[0]}>
                            <Sparkles className="mr-2 h-4 w-4" />
                            Generate My Admission Roadmap
                        </Button>
                    </CardFooter>
                </Card>

                <div className="text-center pt-4 flex flex-wrap justify-center gap-4">
                    <Button onClick={onReset} variant="outline">
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Take Assessment Again
                    </Button>
                    <Button onClick={handleDownload} variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Download Report
                    </Button>
                    <Button asChild>
                      <Link href="/dashboard/colleges">Explore Colleges <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </div>
            </motion.div>
        </CardContent>
    );
}

export function CareerCollegeSelectorAssessment({ results, onComplete, onReset }: { results: any, onComplete: (data: any) => void, onReset: () => void }) {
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

        const input: CareerCollegeRecommendationInput = {
            academicInterests: formatAnswers(questions.academicInterests),
            skillsAssessment: formatAnswers(questions.skillsAssessment),
            workEnvironment: formatAnswers(questions.workEnvironment),
            futureAspirations: formatAnswers(questions.futureAspirations),
             // This field is no longer in the form
            careerGoals: [],
        }

        const response = await getCareerCollegeRecommendations(user.uid, input);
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
            <p className="text-lg text-muted-foreground">Crafting your future path...</p>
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
                                            <FormMessage className="text-center" />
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
                            {currentStep !== steps.length - 1 && <ArrowRight />}
                        </Button>
                    </motion.div>
                </CardFooter>
            </form>
        </FormProvider>
    );
}

    