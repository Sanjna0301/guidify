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
import { Loader2, Sparkles, ArrowLeft, ArrowRight, BookOpen, BarChart, FileText, CheckCircle, BrainCircuit, Goal, Briefcase, TrendingUp, CalendarCheck, RefreshCw, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const questions = {
  academicInterests: [
    { id: 'AI1', q: 'Which of these subjects did you enjoy most in 12th grade?', o: ['Physics & Math', 'Biology & Chemistry', 'Accounts & Economics', 'History & Political Science'] },
    { id: 'AI2', q: 'You prefer courses that are:', o: ['Highly theoretical and research-oriented', 'Practical and project-based', 'A mix of theory and practical application', 'Focused on a specific creative skill'] },
    { id: 'AI3', q: 'When studying, you enjoy:', o: ['Solving complex mathematical equations', 'Understanding biological processes', 'Analyzing business case studies', 'Interpreting literature and historical texts'] },
    { id: 'AI4', q: 'Which topic sounds most interesting for a deep-dive project?', o: ['Artificial Intelligence', 'Human Genetics', 'Global Economic Policies', 'Modern Art Movements'] },
    { id: 'AI5', q: 'You are more drawn to:', o: ['Logical systems and programming', 'Understanding the human body and mind', 'The dynamics of markets and organizations', 'Creative writing and communication'] },
  ],
  skillsAssessment: [
    { id: 'SA1', q: 'Which of these skills is your strongest?', o: ['Problem-solving and analytical thinking', 'Communication and public speaking', 'Leadership and team management', 'Creativity and innovation'] },
    { id: 'SA2', q: 'You are comfortable with:', o: ['Working with complex data sets', 'Writing long essays and reports', 'Presenting in front of a large audience', 'Building or designing something from scratch'] },
    { id: 'SA3', q: 'People often tell you that you are:', o: ['A great listener and empathetic', 'Very organized and detail-oriented', 'A natural leader', 'A creative thinker'] },
    { id: 'SA4', q: 'You find it easy to:', o: ['Learn new software and tech tools', 'Understand different people\'s perspectives', 'Negotiate and persuade others', 'Work with your hands to create something'] },
    { id: 'SA5', q: 'Which task would you be best at?', o: ['Debugging a computer program', 'Mediating a conflict between two people', 'Organizing a large event', 'Designing a logo for a new brand'] },
  ],
  careerGoals: [
    { id: 'CG1', q: 'What is your primary career motivation?', o: ['High earning potential', 'Job security and stability', 'Making a difference in the world', 'Work-life balance'] },
    { id: 'CG2', q: 'In 10 years, you see yourself as:', o: ['A technical expert in a specific field', 'A manager leading a large team', 'An entrepreneur running your own business', 'A freelancer with a flexible schedule'] },
    { id: 'CG3', q: 'You are more interested in a career that offers:', o: ['A clear path for advancement', 'Opportunities for continuous learning', 'A chance to be creative and independent', 'A way to help others directly'] },
    { id: 'CG4', q: 'Which industry excites you the most?', o: ['Technology and IT', 'Healthcare and Medicine', 'Finance and Business', 'Media and Entertainment'] },
    { id: 'CG5', q: 'A "successful" career to you means:', o: ['Achieving a high-level position', 'Becoming financially independent', 'Doing work that you are passionate about', 'Gaining recognition and respect from peers'] },
  ],
  workEnvironment: [
    { id: 'WE1', q: 'You prefer a work environment that is:', o: ['Fast-paced and dynamic', 'Calm and structured', 'Collaborative and team-oriented', 'Independent and autonomous'] },
    { id: 'WE2', q: 'You would rather work in:', o: ['A large multinational corporation', 'A small, innovative startup', 'A government or public sector organization', 'A non-profit or social enterprise'] },
    { id: 'WE3', q: 'Your ideal workspace is:', o: ['A traditional office setting', 'A remote/work-from-home setup', 'A creative studio or workshop', 'A laboratory or research facility'] },
    { id: 'WE4', q: 'You thrive in a job that involves:', o: ['Solving predictable problems with known solutions', 'Tackling new and unforeseen challenges', 'Interacting with clients and customers', 'Deep, focused individual work'] },
    { id: 'WE5', q: 'You value a company culture that emphasizes:', o: ['Innovation and risk-taking', 'Tradition and stability', 'Teamwork and social connection', 'Employee well-being and flexibility'] },
  ],
  futureAspirations: [
    { id: 'FA1', q: 'Are you interested in pursuing higher education (Masters, PhD) after your bachelors?', o: ['Yes, definitely', 'Maybe, after some work experience', 'Unlikely, I want to start working right away', 'I\'m not sure'] },
    { id: 'FA2', q: 'How important is it for you to have a globally recognized degree?', o: ['Very important, I might work abroad', 'Somewhat important', 'Not important, as long as I have the skills', 'I haven\'t thought about it'] },
    { id: 'FA3', q: 'You are willing to spend how many years in college for your primary qualification?', o: ['3 years (e.g., B.A., B.Sc., B.Com)', '4 years (e.g., B.Tech, B.E.)', '5+ years (e.g., integrated Masters, MBBS)', '1-2 years (e.g., Diploma)'] },
    { id: 'FA4', q: 'Your dream is to:', o: ['Invent something new', 'Lead a large company', 'Create a masterpiece (art, music, film)', 'Solve a major social problem'] },
    { id: 'FA5', q: 'Which statement resonates with you most?', o: ['"I want to be an expert in my field."', '"I want to build a successful business."', '"I want to express my creativity."', '"I want to help build a better society."'] },
  ],
};

const allQuestions = [
    ...questions.academicInterests,
    ...questions.skillsAssessment,
    ...questions.careerGoals,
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
  { id: 'careerGoals', title: 'Career Goals', icon: Goal },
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
            careerGoals: formatAnswers(questions.careerGoals),
            workEnvironment: formatAnswers(questions.workEnvironment),
            futureAspirations: formatAnswers(questions.futureAspirations),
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
                            {currentStep !== steps.length - 1 && <ArrowRight />}
                        </Button>
                    </motion.div>
                </CardFooter>
            </form>
        </FormProvider>
    );
}
