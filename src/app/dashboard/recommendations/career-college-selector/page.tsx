
import { CareerCollegeSelectorAssessment } from '@/components/recommendations/career-college-selector-assessment';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';

export default function CareerCollegeSelectorPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <GraduationCap className="h-8 w-8" />
            </div>
          <CardTitle className="text-3xl font-bold">Career & College Selector Assessment</CardTitle>
          <CardDescription>
            Answer 25 questions to find the ideal college courses and career paths for you after 12th grade.
          </CardDescription>
        </CardHeader>
        <CareerCollegeSelectorAssessment />
      </Card>
    </div>
  );
}
