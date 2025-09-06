import { QuizForm } from '@/components/recommendations/quiz-form';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';

export default function RecommendationsPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <GraduationCap className="h-8 w-8" />
            </div>
          <CardTitle className="text-3xl font-bold">Find Your Perfect Course</CardTitle>
          <CardDescription>
            Answer a few questions about your interests, strengths, and personality. Our AI will suggest the best educational paths for you.
          </CardDescription>
        </CardHeader>
        <QuizForm />
      </Card>
    </div>
  );
}
