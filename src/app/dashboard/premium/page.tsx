import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

const premiumFeatures = [
  "In-depth career reports",
  "Personalized one-on-one AI tutoring sessions",
  "Advanced progress analytics",
  "Priority access to new features",
  "Unlimited flashcard sets",
  "Exclusive access to top-tier mentors",
];

export default function PremiumPage() {
  return (
    <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="hidden md:block">
                <div className="bg-gradient-to-br from-primary to-accent/80 p-8 rounded-2xl shadow-2xl text-primary-foreground transform -rotate-3">
                     <h2 className="text-3xl font-bold mb-4">Unlock Your Full Potential</h2>
                    <p className="text-lg opacity-90">
                        Join Guidify Premium to get exclusive access to tools and resources that will accelerate your academic and career journey.
                    </p>
                </div>
            </div>

            <Card className="shadow-2xl">
                <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold">Guidify Premium</CardTitle>
                <CardDescription>Supercharge your learning experience.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                <div className="text-center">
                    <p><span className="text-4xl font-extrabold">$9.99</span><span className="text-muted-foreground">/month</span></p>
                    <p className="text-sm text-muted-foreground mt-1">or $99 annually (Save 20%)</p>
                </div>
                <ul className="space-y-3">
                    {premiumFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                    </li>
                    ))}
                </ul>
                </CardContent>
                 <CardFooter className="flex flex-col gap-2">
                    <Button className="w-full" size="lg">Upgrade to Premium</Button>
                     <Button variant="outline" className="w-full">Start 7-day free trial</Button>
                </CardFooter>
            </Card>
        </div>
    </div>
  );
}
