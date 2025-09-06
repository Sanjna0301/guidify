
import { StreamSelectorAssessment } from '@/components/recommendations/stream-selector-assessment';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Microscope } from 'lucide-react';

export default function StreamSelectorPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Microscope className="h-8 w-8" />
            </div>
          <CardTitle className="text-3xl font-bold">Stream Selector Assessment</CardTitle>
          <CardDescription>
            Answer 25 questions to discover the best academic stream for you after 10th grade.
          </CardDescription>
        </CardHeader>
        <StreamSelectorAssessment />
      </Card>
    </div>
  );
}
