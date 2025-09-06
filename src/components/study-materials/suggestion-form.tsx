
"use client";

import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Sparkles, ExternalLink, RefreshCw } from 'lucide-react';
import { getStudySuggestions } from '@/app/actions';
import type { StudyMaterialSuggestionsOutput } from '@/ai/flows/ai-study-material-suggestions';
import { useToast } from '@/hooks/use-toast';
import { subjects, gradeLevels, learningStyles } from '@/lib/data';

const formSchema = z.object({
  subject: z.string().min(1, 'Please select a subject.'),
  gradeLevel: z.string().min(1, 'Please select a grade level.'),
  learningStyle: z.string().min(1, 'Please select a learning style.'),
});

type FormData = z.infer<typeof formSchema>;

export function SuggestionForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<StudyMaterialSuggestionsOutput | null>(null);
  const { toast } = useToast();

  const methods = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const processForm = async (data: FormData) => {
    setIsLoading(true);
    setResults(null);
    const response = await getStudySuggestions(data);
    setIsLoading(false);

    if (response.success && response.data) {
      setResults(response.data);
    } else {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: response.error || "Could not fetch suggestions. Please try again.",
      });
    }
  };
  
  const resetForm = () => {
    setResults(null);
    methods.reset();
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(processForm)}>
        {!results && (
        <CardContent className="p-6 grid gap-6 md:grid-cols-3">
          <FormField
            control={methods.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Subject</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger><SelectValue placeholder="Select a subject" /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {subjects.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={methods.control}
            name="gradeLevel"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Grade Level</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger><SelectValue placeholder="Select a grade level" /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {gradeLevels.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={methods.control}
            name="learningStyle"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Learning Style</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger><SelectValue placeholder="Select a learning style" /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {learningStyles.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </CardContent>
        )}

        {isLoading && (
            <div className="flex flex-col items-center justify-center p-12 gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-lg text-muted-foreground">Finding the best materials for you...</p>
            </div>
        )}

        {results && (
            <div className="p-6">
                 <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold flex items-center justify-center gap-2">
                        <Sparkles className="h-6 w-6 text-primary" />
                        Suggested Study Materials
                    </h3>
                </div>
                <motion.div 
                    className="grid gap-4 md:grid-cols-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, transition: { staggerChildren: 0.1 } }}
                >
                    {results.suggestedMaterials.map((material, index) => (
                        <motion.div key={index} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                            <Card className="shadow-sm h-full hover:shadow-md transition-shadow">
                                <CardHeader>
                                    <CardTitle className="text-lg flex justify-between items-start">
                                        {material.title}
                                        {material.url && (
                                            <Button variant="ghost" size="icon" asChild>
                                                <Link href={material.url} target="_blank">
                                                    <ExternalLink className="h-4 w-4 text-muted-foreground" />
                                                </Link>
                                            </Button>
                                        )}
                                    </CardTitle>
                                    <CardDescription className="capitalize font-medium text-primary">{material.type}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">{material.description}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        )}

        <CardFooter className="flex justify-end pt-6">
            {results ? (
                 <Button type="button" variant="outline" onClick={resetForm}>
                    <RefreshCw /> Search Again
                 </Button>
            ) : (
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                    Get Suggestions
                </Button>
            )}
        </CardFooter>
      </form>
    </FormProvider>
  );
}
