import { SuggestionForm } from "@/components/study-materials/suggestion-form";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BookOpenCheck } from "lucide-react";

export default function StudyMaterialsPage() {
    return (
        <div className="max-w-4xl mx-auto">
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <BookOpenCheck className="h-8 w-8" />
                    </div>
                    <CardTitle className="text-3xl font-bold">AI Study Material Suggestions</CardTitle>
                    <CardDescription>
                        Tell us what you're studying, and our AI will find the best learning resources for you.
                    </CardDescription>
                </CardHeader>
                <SuggestionForm />
            </Card>
        </div>
    );
}
