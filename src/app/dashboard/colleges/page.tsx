
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { colleges as allColleges } from '@/lib/data';
import { fetchCampusTour } from '@/app/actions';
import { MapPin, Search, Bot, Wand2, Loader2, School, Map } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { EmptyState } from '@/components/ui/empty-state';

export default function CollegesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isTourLoading, setIsTourLoading] = useState(false);
  const [tourScript, setTourScript] = useState<string | null>(null);
  const [currentCollege, setCurrentCollege] = useState<string | null>(null);
  const { toast } = useToast();


  const filteredColleges = allColleges.filter(college =>
    college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    college.location.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const handleTakeTour = async (collegeName: string) => {
    setIsTourLoading(true);
    setCurrentCollege(collegeName);
    setTourScript(null);
    const response = await fetchCampusTour({ collegeName });
    setIsTourLoading(false);

    if (response.success && response.data) {
      setTourScript(response.data.tourScript);
    } else {
       toast({
        variant: "destructive",
        title: "An error occurred",
        description: response.error || "Could not fetch the tour. Please try again.",
      });
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Government Colleges Directory</h1>
        <p className="text-muted-foreground">Find information about government colleges near you.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search by college name or location..."
          className="w-full max-w-lg pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredColleges.length > 0 ? (
          filteredColleges.map((college) => (
            <Card key={college.id} className="overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col">
              <div className="relative h-48 w-full">
                <Image
                  src={college.image}
                  alt={college.name}
                  fill
                  className="object-cover"
                  data-ai-hint={college['data-ai-hint']}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <CardHeader>
                <CardTitle>{college.name}</CardTitle>
                <p className="text-sm text-muted-foreground flex items-center gap-1"><MapPin className="h-4 w-4" />{college.location}</p>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex flex-wrap gap-2">
                  {college.programs.map((prog) => (
                    <Badge key={prog} variant="secondary">{prog}</Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Dialog onOpenChange={() => { setTourScript(null); setCurrentCollege(null); }}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full">View Details</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px] md:max-w-[800px] lg:max-w-4xl">
                    <DialogHeader>
                      <DialogTitle className="text-2xl">{college.name}</DialogTitle>
                      <DialogDescription><MapPin className="inline h-4 w-4 mr-1"/>{college.location}</DialogDescription>
                    </DialogHeader>
                    <div className="grid md:grid-cols-2 gap-8 py-4">
                      <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <p className="font-semibold">Admission / Cut-off:</p><p>{college.cutOff}</p>
                            <p className="font-semibold">Medium of Instruction:</p><p>{college.medium}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Available Programs:</h4>
                            <div className="flex flex-wrap gap-2">
                              {college.programs.map((prog) => (
                                <Badge key={prog} variant="outline">{prog}</Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Facilities:</h4>
                            <div className="flex flex-wrap gap-2">
                              {college.facilities.map((facility) => (
                                <Badge key={facility} variant="outline">{facility}</Badge>
                              ))}
                            </div>
                          </div>
                          <Separator />
                          <div className="space-y-4">
                              {tourScript && currentCollege === college.name && (
                                <div className="p-4 bg-muted/50 rounded-lg space-y-3">
                                      <h4 className="font-semibold flex items-center gap-2"><Bot className="h-5 w-5 text-primary"/>AI Campus Tour</h4>
                                      <p className="text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed">{tourScript}</p>
                                </div>
                              )}
                              <Button className="w-full" onClick={() => handleTakeTour(college.name)} disabled={isTourLoading && currentCollege === college.name}>
                                  {isTourLoading && currentCollege === college.name ? (
                                      <Loader2 className="animate-spin" />
                                  ) : (
                                      <Wand2 />
                                  )}
                                  {isTourLoading && currentCollege === college.name ? 'Our AI guide is getting ready...' : 'Take AI-Powered Tour'}
                              </Button>
                          </div>
                      </div>
                      <div className="space-y-4">
                         <h4 className="font-semibold flex items-center gap-2"><Map className="h-5 w-5 text-primary"/>Campus Map</h4>
                         <div className="aspect-video w-full rounded-lg overflow-hidden border">
                           <iframe
                              src={college.googleMapsEmbedUrl}
                              width="100%"
                              height="100%"
                              style={{ border: 0 }}
                              allowFullScreen={false}
                              loading="lazy"
                              referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                         </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardFooter>
            </Card>
          ))
        ) : (
            <EmptyState icon={School} title="No Colleges Found" description="No colleges matched your search. Try a different college name or location." />
        )}
      </div>
    </div>
  );
}
