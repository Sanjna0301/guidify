'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { studyBuddies as allBuddies } from '@/lib/data';
import { Search, MapPin, BookOpen, UserPlus, UsersRound } from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';

export default function StudyBuddiesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const filteredBuddies = allBuddies.filter(buddy =>
    buddy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    buddy.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    buddy.subjects.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleConnect = (name: string) => {
    toast({
        title: "Connection Request Sent!",
        description: `Your request to connect with ${name} has been sent.`,
        duration: 5000,
    });
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Find Study Buddies</h1>
        <p className="text-muted-foreground">Connect with other students who share your subjects and interests.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search by name, location, or subject..."
          className="w-full max-w-2xl pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredBuddies.length > 0 ? (
          filteredBuddies.map((buddy) => (
            <Card key={buddy.id} className="flex flex-col shadow-sm hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center gap-4">
                <Avatar className="h-16 w-16 border-2 border-primary">
                  <AvatarImage src={buddy.image} alt={buddy.name} data-ai-hint={buddy['data-ai-hint']} />
                  <AvatarFallback>{buddy.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-xl">{buddy.name}</CardTitle>
                  <CardDescription className="flex items-center gap-1.5 text-sm">
                      <MapPin className="h-4 w-4" /> {buddy.location}
                  </CardDescription>
                  <CardDescription className="flex items-center gap-1.5 text-sm mt-1">
                      <BookOpen className="h-4 w-4" /> {buddy.grade}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <p className="text-sm text-muted-foreground">{buddy.bio}</p>
                <div>
                  <h4 className="font-semibold text-sm mb-2">Subjects:</h4>
                  <div className="flex flex-wrap gap-2">
                    {buddy.subjects.map((skill) => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" onClick={() => handleConnect(buddy.name)}>
                  <UserPlus className="mr-2 h-4 w-4" />
                  Connect
                </Button>
              </CardFooter>
            </Card>
          ))
        ) : (
            <EmptyState icon={UsersRound} title="No Study Buddies Found" description="No one matched your search. Try searching for a different subject or location." />
        )}
      </div>
    </div>
  );
}
