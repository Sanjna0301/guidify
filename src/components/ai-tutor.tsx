
'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, User, Send, Loader2, Sparkles } from "lucide-react";
import { askAiTutor } from "@/app/actions";
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type Message = {
    role: 'user' | 'model';
    content: string;
};

export function AiTutor({ isDialog = false }: { isDialog?: boolean }) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleSendMessage = async () => {
        if (!input.trim()) return;

        const userMessage: Message = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        const response = await askAiTutor({
            question: input,
            history: messages
        });

        setIsLoading(false);

        if (response.success && response.data) {
            const modelMessage: Message = { role: 'model', content: response.data.answer };
            setMessages(prev => [...prev, modelMessage]);
        } else {
            toast({
                variant: 'destructive',
                title: 'An error occurred',
                description: response.error || 'The AI Tutor could not respond. Please try again.',
            });
            // Optional: remove the user message if the API call fails
            setMessages(prev => prev.slice(0, prev.length -1));
        }
    };

    const TutorContainer = isDialog ? React.Fragment : Card;
    const containerProps = isDialog ? {} : { className: "flex flex-col h-[410px]" };

    return (
        <TutorContainer {...containerProps}>
            {!isDialog && (
                 <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Sparkles className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle className="text-xl">AI Tutor</CardTitle>
                            <CardDescription>Ask me anything about your studies!</CardDescription>
                        </div>
                    </div>
                </CardHeader>
            )}
           
            <CardContent className={cn("flex-grow overflow-hidden flex flex-col", isDialog && "p-6")}>
                <ScrollArea className="flex-grow pr-4 -mr-4">
                    <div className="space-y-4">
                        {messages.length === 0 && (
                            <div className="text-center text-muted-foreground py-8">
                                <p>Examples:</p>
                                <p className="text-sm">"Explain Newton's First Law"</p>
                                <p className="text-sm">"What are the main causes of WWII?"</p>
                                <p className="text-sm">"Summarize the plot of Macbeth"</p>
                            </div>
                        )}
                        {messages.map((message, index) => (
                            <div key={index} className={cn(
                                "flex items-start gap-3",
                                message.role === 'user' ? "justify-end" : "justify-start"
                            )}>
                                {message.role === 'model' && <Bot className="h-6 w-6 text-primary flex-shrink-0" />}
                                <div className={cn(
                                    "p-3 rounded-lg max-w-sm",
                                    message.role === 'user' ? "bg-primary text-primary-foreground" : "bg-muted"
                                )}>
                                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                </div>
                                {message.role === 'user' && <User className="h-6 w-6 text-muted-foreground flex-shrink-0" />}
                            </div>
                        ))}
                         {isLoading && (
                            <div className="flex items-start gap-3 justify-start">
                                <Bot className="h-6 w-6 text-primary flex-shrink-0" />
                                <div className="p-3 rounded-lg bg-muted">
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                </div>
                            </div>
                        )}
                    </div>
                </ScrollArea>
            </CardContent>
            <CardFooter className={cn("border-t pt-4", isDialog && "p-6")}>
                <div className="flex w-full items-center space-x-2">
                    <Input
                        id="message"
                        placeholder="Type your question..."
                        className="flex-1"
                        autoComplete="off"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if(e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSendMessage();
                            }
                        }}
                    />
                    <Button type="submit" size="icon" onClick={handleSendMessage} disabled={isLoading}>
                        <Send className="h-4 w-4" />
                        <span className="sr-only">Send</span>
                    </Button>
                </div>
            </CardFooter>
        </TutorContainer>
    );
}
