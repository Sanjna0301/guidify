
'use client';

import { StreamSelectorAssessment } from '@/components/recommendations/stream-selector-assessment';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Microscope } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function StreamSelectorPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [results, setResults] = useState<string | null>(null);

  useEffect(() => {
    const resultsData = searchParams.get('results');
    if (resultsData) {
      try {
        setResults(JSON.parse(resultsData));
      } catch (e) {
        console.error("Failed to parse results from URL", e);
        // If parsing fails, redirect to the assessment page without results
        router.push('/dashboard/recommendations/stream-selector');
      }
    }
  }, [searchParams, router]);

  const handleAssessmentComplete = (data: any) => {
    const resultsString = JSON.stringify(data);
    setResults(data);
    // Pushing to URL allows for sharing/bookmarking results.
    router.push(`/dashboard/recommendations/stream-selector?results=${encodeURIComponent(resultsString)}`);
  };
  
  const handleReset = () => {
    setResults(null);
    router.push('/dashboard/recommendations/stream-selector');
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Microscope className="h-8 w-8" />
            </div>
          <CardTitle className="text-3xl font-bold">Stream Selector Assessment</CardTitle>
          <CardDescription>
            {results ? 'Your personalized stream report is ready!' : 'Answer 25 questions to discover the best academic stream for you after 10th grade.'}
          </CardDescription>
        </CardHeader>
        <StreamSelectorAssessment 
            results={results}
            onComplete={handleAssessmentComplete}
            onReset={handleReset}
        />
      </Card>
    </div>
  );
}
