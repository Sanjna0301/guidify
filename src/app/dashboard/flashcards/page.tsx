import { FlashcardGenerator } from "@/components/flashcards/flashcard-generator";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Layers } from "lucide-react";

export default function FlashcardsPage() {
    return (
        <div className="max-w-4xl mx-auto">
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Layers className="h-8 w-8" />
                    </div>
                    <CardTitle className="text-3xl font-bold">AI Flashcard Generator</CardTitle>
                    <CardDescription>
                        Enter any topic, and our AI will create a set of flashcards to help you study.
                    </CardDescription>
                </CardHeader>
                <FlashcardGenerator />
            </Card>
        </div>
    );
}
