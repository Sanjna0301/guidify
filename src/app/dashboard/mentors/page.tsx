'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { mentors as allMentors } from '@/lib/data';
import { Search, Send, CheckCircle, Users } from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';

export default function MentorsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMentor, setSelectedMentor] = useState<(typeof allMentors)[0] | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [messageSent, setMessageSent] = useState(false);
  const { toast } = useToast();

  const filteredMentors = allMentors.filter(mentor =>
    mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.expertise.some(e => e.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleRequestChat = (mentor: (typeof allMentors)[0]) => {
    setSelectedMentor(mentor);
    setMessageSent(false);
    setDialogOpen(true);
  };
  
  const handleSendMessage = () => {
    // In a real app, this would send the message.
    // For now, we'll just show a confirmation.
    setMessageSent(true);
    toast({
        title: "Request Sent!",
        description: `Your request for a chat with ${selectedMentor?.name} has been sent.`,
        duration: 5000,
    });
  }
  

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mentorship Connection</h1>
        <p className="text-muted-foreground">Find and connect with professionals in your field of interest.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search by name, title, company, or expertise..."
          className="w-full max-w-2xl pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredMentors.length > 0 ? (
          filteredMentors.map((mentor) => (
            <Card key={mentor.id} className="flex flex-col shadow-sm hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center gap-4">
                <Avatar className="h-16 w-16 border-2 border-primary">
                  <AvatarImage src={mentor.image} alt={mentor.name} data-ai-hint={mentor['data-ai-hint']} />
                  <AvatarFallback>{mentor.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-xl">{mentor.name}</CardTitle>
                  <CardDescription>{mentor.title} at {mentor.company}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <p className="text-sm text-muted-foreground">{mentor.bio}</p>
                <div>
                  <h4 className="font-semibold text-sm mb-2">Expertise:</h4>
                  <div className="flex flex-wrap gap-2">
                    {mentor.expertise.map((skill) => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" onClick={() => handleRequestChat(mentor)}>
                  <Send className="mr-2 h-4 w-4" />
                  Request a Chat
                </Button>
              </CardFooter>
            </Card>
          ))
        ) : (
            <EmptyState icon={Users} title="No Mentors Found" description="No mentors matched your search. Try searching for a different role or expertise." />
        )}
      </div>
      
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
            <DialogHeader>
                <DialogTitle className="text-2xl">Connect with {selectedMentor?.name}</DialogTitle>
                <DialogDescription>
                    Send a message to request a virtual coffee chat.
                </DialogDescription>
            </DialogHeader>
            {messageSent ? (
                <div className="flex flex-col items-center justify-center space-y-4 py-8">
                    <CheckCircle className="h-16 w-16 text-green-500" />
                    <h3 className="text-xl font-bold">Request Sent!</h3>
                    <p className="text-muted-foreground text-center">You will be notified when {selectedMentor?.name} responds.</p>
                    <Button onClick={() => setDialogOpen(false)}>Close</Button>
                </div>
            ) : (
                <div className="space-y-4 py-4">
                    <Textarea 
                        readOnly
                        rows={5}
                        value={`Hi ${selectedMentor?.name},\n\nI'm a student exploring a career in [Your Field of Interest] and I'm very impressed by your experience. I would be grateful for the opportunity to connect for a brief virtual coffee chat to learn more about your journey and insights.\n\nThank you for your time and consideration.\n\nBest,\n[Your Name]`}
                    />
                    <p className="text-xs text-muted-foreground">You can customize this message before sending.</p>
                    <Button className="w-full" onClick={handleSendMessage}>
                        <Send className="mr-2 h-4 w-4" />
                        Send Connection Request
                    </Button>
                </div>
            )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
