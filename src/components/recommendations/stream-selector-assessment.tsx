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

const questions = {
  interests: [
    { id: 'I1', q: 'Which subject do you enjoy studying the most?', o: ['Science (Physics, Chemistry, Biology)', 'Mathematics', 'Social Studies (History, Geography)', 'Languages (English, Hindi, etc.)'] },
    { id: 'I2', q: 'In your free time, you are most likely to be found:', o: ['Building or tinkering with things', 'Reading a book or writing', 'Participating in a debate or group discussion', 'Drawing, painting, or playing music'] },
    { id: 'I3', q: 'You are fascinated by:', o: ['How technology works', 'Economic trends and business news', 'Human behavior and culture', 'The natural world and scientific discoveries'] },
    { id: 'I4', q: 'If you were to watch a documentary, you would choose one about:', o: ['A historical event', 'A new scientific breakthrough', 'The stock market', 'An artist or musician'] },
    { id: 'I5', q: 'Which of these activities sounds most appealing?', o: ['Solving complex logical puzzles', 'Analyzing a piece of literature', 'Creating a business plan for a startup', 'Conducting a science experiment'] },
  ],
  aptitude: [
    { id: 'A1', q: 'When faced with a complex problem, you first:', o: ['Break it down into smaller, logical steps', 'Brainstorm creative and unconventional solutions', 'Discuss it with others to get different perspectives', 'Research what has been done before'] },
    { id: 'A2', q: 'You find it easiest to work with:', o: ['Numbers and data', 'Words and ideas', 'People and teams', 'Visuals and patterns'] },
    { id: 'A3', q: 'Which skill comes more naturally to you?', o: ['Critical thinking and analysis', 'Empathy and understanding others', 'Strategic planning and organizing', 'Creative expression'] },
    { id: 'A4', q: 'You are good at:', o: ['Remembering facts and figures', 'Finding patterns and connections', 'Persuading or convincing others', 'Following a set of instructions precisely'] },
    { id: 'A5', q: 'When learning something new, you prefer:', o: ['Hands-on practice and experiments', 'Reading textbooks and theoretical material', 'Watching videos and live demonstrations', 'Group discussions and debates'] },
  ],
  personality: [
    { id: 'P1', q: 'In a group project, you usually take the role of:', o: ['The leader who organizes the tasks', 'The researcher who gathers information', 'The creative who comes up with ideas', 'The peacemaker who ensures everyone works together'] },
    { id: 'P2', q: 'You consider yourself to be more:', o: ['Practical and realistic', 'Imaginative and idealistic', 'Analytical and objective', 'Spontaneous and adaptable'] },
    { id: 'P3', q: 'You feel most energized when:', o: ['Working alone on a focused task', 'Collaborating with a team', 'Presenting your ideas to others', 'Exploring a new, unstructured topic'] },
    { id: 'P4', q: 'When making decisions, you rely more on:', o: ['Logic and facts', 'Your intuition and feelings', 'Advice from trusted people', 'Past experiences'] },
    { id: 'P5', q: 'Which word best describes you?', o: ['Curious', 'Organized', 'Expressive', 'Methodical'] },
  ],
  learningStyle: [
    { id: 'L1', q: 'You learn best by:', o: ['Seeing diagrams and charts (Visual)', 'Listening to lectures and podcasts (Auditory)', 'Doing hands-on activities (Kinesthetic)', 'Reading and writing notes (Reading/Writing)'] },
    { id: 'L2', q: 'When you assemble a new gadget, you:', o: ['Follow the visual diagrams in the manual', 'Have someone explain the steps to you', 'Jump right in and figure it out by doing', 'Read the instruction manual cover to cover first'] },
    { id: 'L3', q: 'To remember a phone number, you would:', o: ['Visualize the numbers in your head', 'Say it out loud repeatedly', 'Write it down multiple times', 'Associate the numbers with a pattern on a keypad'] },
    { id: 'L4', q: 'In a classroom, you pay most attention to:', o: ['The teacher\'s body language and demonstrations', 'The words the teacher is saying', 'The notes written on the board', 'The activity you are currently doing'] },
    { id: 'L5', q: 'You prefer a teacher who:', o: ['Uses a lot of visual aids', 'Leads engaging discussions', 'Gives practical assignments', 'Provides detailed handouts and readings'] },
  ],
  careerPreferences: [
    { id: 'C1', q: 'Ideally, you would like a career that involves:', o: ['Innovation and creating new things', 'Helping and serving people', 'Managing and leading teams', 'Analyzing information and solving problems'] },
    { id: 'C2', q: 'Which work environment sounds most appealing?', o: ['A quiet office or library', 'A bustling, collaborative workspace', 'A laboratory or research facility', 'Out in the field or traveling'] },
    { id: 'C3', q: 'You are most motivated by:', o: ['Financial success and stability', 'Making a positive impact on society', 'Intellectual challenges and learning', 'Creative freedom and self-expression'] },
    { id: 'C4', q: 'You prefer tasks that are:', o: ['Structured and predictable', 'Varied and unpredictable', 'Challenging and require deep thinking', 'Creative and allow for interpretation'] },
    { id: 'C5', q: 'In the future, you see yourself as:', o: ['An expert in a specialized field', 'An entrepreneur or business owner', 'A creative artist or writer', 'A social activist or community leader'] },
  ],
};

const allQuestions = [
    ...questions.interests,
    ...questions.aptitude,
    ...questions.personality,
    ...questions.learningStyle,
    ...questions.careerPreferences,
];

const formSchema = z.object(
    Object.fromEntries(allQuestions.map(q => [q.id, z.string({ required_error: 'Please select an answer.' })]))
);

type FormData = z.infer<typeof formSchema>;

const steps = [
  { id: 'interests', title: 'Your Interests', icon: Sparkles },
  { id: 'aptitude', title: 'Your Aptitude', icon: BrainCircuit },
  { id: 'personality', title: 'Your Personality', icon: UserCircle },
  { id: 'learningStyle', title: 'Your Learning Style', icon: BookOpen },
  { id: 'careerPreferences', title: 'Career Preferences', icon: Goal },
];

function ResultsDisplay({ data, onReset }: { data: StreamRecommendationOutput, onReset: () => void }) {
    const router = useRouter();
    const [user] = useAuthState(auth);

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
            learningStyle: formatAnswers(questions.learningStyle),
            careerPreferences: formatAnswers(questions.careerPreferences),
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
                                            <FormLabel className="text-base">{q.q}</FormLabel>
                                            <FormControl>
                                                <RadioGroup
                                                onValueChange={field.onChange}
                                                defaultValue={field.value}
                                                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                                                >
                                                {q.o.map(option => (
                                                     <FormItem key={option} className="flex items-center space-x-3 space-y-0">
                                                        <FormControl>
                                                            <RadioGroupItem value={option} />
                                                        </FormControl>
                                                        <FormLabel className="font-normal text-sm">{option}</FormLabel>
                                                    </FormItem>
                                                ))}
                                                </RadioGroup>
                                            </FormControl>
                                            <FormMessage />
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
