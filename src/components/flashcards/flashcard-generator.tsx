'use client';

import { useState, useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { Loader2, Sparkles, RefreshCw, ArrowLeft, ArrowRight } from 'lucide-react';
import { createFlashcards } from '@/app/actions';
import type { GenerateFlashcardsOutput } from '@/ai/flows/generate-flashcards';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';


const formSchema = z.object({
  topic: z.string().min(3, 'Please enter a valid topic.'),
});

type FormData = z.infer<typeof formSchema>;

function Flashcard({ question, answer }: { question: string; answer: string }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="perspective-1000 h-full w-full">
      <motion.div
        className="relative h-full w-full transform-style-preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front of the card */}
        <div className="absolute backface-hidden flex h-full w-full items-center justify-center rounded-lg border bg-card p-6 text-card-foreground shadow-md">
          <p className="text-xl font-semibold text-center">{question}</p>
        </div>

        {/* Back of the card */}
        <div className="absolute backface-hidden flex h-full w-full items-center justify-center rounded-lg border bg-primary p-6 text-primary-foreground shadow-md transform-rotate-y-180">
          <p className="text-lg text-center">{answer}</p>
        </div>
      </motion.div>
    </div>
  );
}


export function FlashcardGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<GenerateFlashcardsOutput | null>(null);
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  const { toast } = useToast();

  const methods = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: '',
    },
  });

  const processForm = async (data: FormData) => {
    setIsLoading(true);
    setResults(null);
    const response = await createFlashcards(data);
    setIsLoading(false);

    if (response.success && response.data) {
      setResults(response.data);
    } else {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: response.error || "Could not generate flashcards. Please try again.",
      });
    }
  };
  
  const resetForm = () => {
    setResults(null);
    methods.reset();
  }

  useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])


  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(processForm)}>
        {!results && !isLoading && (
        <CardContent className="p-6">
           <FormField
              control={methods.control}
              name="topic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Topic</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., The Solar System, World War II, React Hooks" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        </CardContent>
        )}

        {isLoading && (
            <div className="flex flex-col items-center justify-center p-12 gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-lg text-muted-foreground">Our AI is creating your flashcards...</p>
            </div>
        )}

        {results && (
            <div className="p-6 space-y-6">
                 <div className="text-center">
                    <h3 className="text-2xl font-bold flex items-center justify-center gap-2">
                        <Sparkles className="h-6 w-6 text-primary" />
                        Your Flashcards are Ready!
                    </h3>
                    <p className="text-muted-foreground text-sm mt-1">Click a card to flip it over.</p>
                </div>
                 <Carousel setApi={setApi} className="w-full">
                    <CarouselContent>
                    {results.flashcards.map((card, index) => (
                        <CarouselItem key={index}>
                            <div className="p-1 h-64">
                                <Flashcard question={card.question} answer={card.answer} />
                            </div>
                        </CarouselItem>
                    ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-[-10px] top-1/2 -translate-y-1/2" />
                    <CarouselNext className="absolute right-[-10px] top-1/2 -translate-y-1/2" />
                </Carousel>
                <div className="py-2 text-center text-sm text-muted-foreground">
                    Card {current} of {count}
                </div>
            </div>
        )}

        <CardFooter className="flex justify-end pt-6">
            {results ? (
                 <Button type="button" variant="outline" onClick={resetForm}>
                    <RefreshCw className="mr-2" /> Create New Set
                 </Button>
            ) : (
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2" /> : <Sparkles className="mr-2" />}
                    Generate Flashcards
                </Button>
            )}
        </CardFooter>
      </form>
    </FormProvider>
  );
}

// Add these utility classes to your global CSS for the 3D effect
/*
.perspective-1000 {
  perspective: 1000px;
}
.transform-style-preserve-3d {
  transform-style: preserve-3d;
}
.backface-hidden {
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}
.transform-rotate-y-180 {
  transform: rotateY(180deg);
}
*/
