
'use client';

import { useState } from 'react';
import { useForm, FormProvider, useFormContext } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { CardContent, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles, BookCheck, ArrowLeft, ArrowRight } from 'lucide-react';
import { getCourseRecommendations } from '@/app/actions';
import type { PersonalizedCourseRecommendationsOutput } from '@/ai/flows/personalized-course-recommendations';
import { useToast } from '@/hooks/use-toast';
import { useCareerReadiness } from '@/hooks/use-career-readiness';

const formSchema = z.object({
  interests: z.string().min(10, 'Please describe your interests in a bit more detail.'),
  strengths: z.string().min(10, 'Please describe your strengths in a bit more detail.'),
  personalityTraits: z.string().min(10, 'Please describe your personality in a bit more detail.'),
  academicPerformance: z.string().min(1, 'Please enter your recent academic performance.'),
});

type FormData = z.infer<typeof formSchema>;

const steps = [
  { id: 'interests', title: 'Your Interests', fields: ['interests'] },
  { id: 'strengths', title: 'Your Strengths', fields: ['strengths'] },
  { id: 'personality', title: 'Your Personality', fields: ['personalityTraits', 'academicPerformance'] },
];

export function QuizForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<PersonalizedCourseRecommendationsOutput | null>(null);
  const { toast } = useToast();
  const { completeTask } = useCareerReadiness();

  const methods = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      interests: '',
      strengths: '',
      personalityTraits: '',
      academicPerformance: '',
    },
  });

  const { trigger, handleSubmit } = methods;

  const handleNext = async () => {
    const fields = steps[currentStep].fields as (keyof FormData)[];
    const output = await trigger(fields, { shouldFocus: true });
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
    setIsLoading(true);
    const response = await getCourseRecommendations(data);
    setIsLoading(false);

    if (response.success && response.data) {
      setResults(response.data);
      completeTask('recommendationQuiz');
    } else {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: response.error || "Could not fetch recommendations. Please try again.",
      });
    }
  };
  
  const resetForm = () => {
    setResults(null);
    setCurrentStep(0);
    methods.reset();
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 gap-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="text-lg text-muted-foreground">Our AI is analyzing your profile...</p>
        <p className="text-sm text-muted-foreground">This may take a moment.</p>
      </div>
    );
  }

  if (results) {
    return (
      <CardContent className="p-6">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
        >
            <div className="text-center mb-6">
                <h3 className="text-2xl font-bold flex items-center justify-center gap-2">
                    <Sparkles className="h-6 w-6 text-primary" />
                    Your Personalized Recommendations
                </h3>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-lg mb-2 flex items-center gap-2"><BookCheck className="text-accent"/>Recommended Courses</h4>
                <ul className="list-disc list-inside space-y-1 text-foreground/90 pl-2">
                  {results.recommendedCourses.map((course, index) => (
                    <li key={index}>{course}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Reasoning</h4>
                <p className="text-foreground/90 whitespace-pre-wrap">{results.reasoning}</p>
              </div>
            </div>
            <div className="text-center mt-8">
                <Button onClick={resetForm} variant="outline">Take the Quiz Again</Button>
            </div>
        </motion.div>
      </CardContent>
    );
  }

  return (
    <FormProvider {...methods}>
      <form>
        <CardContent className="p-6 space-y-6">
          <div className="relative h-2 w-full bg-muted rounded-full overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full bg-primary"
              initial={{ width: `${(currentStep / steps.length) * 100}%` }}
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ ease: "easeInOut", duration: 0.5 }}
            />
          </div>
          <h3 className="text-xl font-semibold text-center">{steps[currentStep].title}</h3>

          <div className={currentStep === 0 ? 'block' : 'hidden'}>
            <FormField
              control={methods.control}
              name="interests"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>What subjects or activities do you enjoy the most? (e.g., coding, painting, debating)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe your interests..." {...field} rows={5} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className={currentStep === 1 ? 'block' : 'hidden'}>
            <FormField
              control={methods.control}
              name="strengths"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>What are you good at? (e.g., problem-solving, communication, creativity)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe your key strengths..." {...field} rows={5} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className={currentStep === 2 ? 'block' : 'hidden'}>
            <div className="space-y-4">
              <FormField
                control={methods.control}
                name="personalityTraits"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>How would you describe your personality? (e.g., introvert, analytical, leader)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe your personality traits..." {...field} rows={5}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={methods.control}
                name="academicPerformance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What is your recent academic performance? (e.g., percentage, GPA, grades)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 85% in 12th grade" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button type="button" variant="outline" onClick={handlePrev} disabled={currentStep === 0}>
            <ArrowLeft/> Back
          </Button>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button type="button" onClick={handleNext} disabled={isLoading}>
                {isLoading && currentStep === steps.length -1 ? (
                    <Loader2 className="animate-spin" />
                ) : (
                    currentStep === steps.length - 1 ? 'Get Recommendations' : 'Next'
                )}
                {currentStep !== steps.length - 1 && <ArrowRight />}
            </Button>
          </motion.div>
        </CardFooter>
      </form>
    </FormProvider>
  );
}
