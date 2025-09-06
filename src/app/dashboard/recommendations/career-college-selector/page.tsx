
'use client';

import { CareerCollegeSelectorAssessment } from '@/components/recommendations/career-college-selector-assessment';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function CareerCollegeSelectorPage() {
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
        router.push('/dashboard/recommendations/career-college-selector');
      }
    }
  }, [searchParams, router]);

  const handleAssessmentComplete = (data: any) => {
    const resultsString = JSON.stringify(data);
    setResults(data);
    router.push(`/dashboard/recommendations/career-college-selector?results=${encodeURIComponent(resultsString)}`);
  };

  const handleReset = () => {
    setResults(null);
    router.push('/dashboard/recommendations/career-college-selector');
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <GraduationCap className="h-8 w-8" />
            </div>
          <CardTitle className="text-3xl font-bold">Career & College Selector Assessment</CardTitle>
          <CardDescription>
            {results ? 'Your personalized career and college report is ready.' : 'Answer 25 questions to find the ideal college courses and career paths for you after 12th grade.'}
          </CardDescription>
        </CardHeader>
        <CareerCollegeSelectorAssessment 
          results={results}
          onComplete={handleAssessmentComplete}
          onReset={handleReset}
        />
      </Card>
    </div>
  );
}
