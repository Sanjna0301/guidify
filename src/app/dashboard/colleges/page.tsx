
'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { colleges as allColleges } from '@/lib/data';
import { fetchCampusTour } from '@/app/actions';
import { MapPin, Search, Bot, Wand2, Loader2, School, Map, Filter, ArrowUpDown } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { EmptyState } from '@/components/ui/empty-state';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

type College = typeof allColleges[0];
type SortKey = 'name_asc' | 'name_desc' | 'fees_asc' | 'fees_desc' | 'rank_asc' | 'rank_desc';


const allPrograms = [...new Set(allColleges.flatMap(c => c.programs))];
const allFacilities = [...new Set(allColleges.flatMap(c => c.facilities))];

export default function CollegesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isTourLoading, setIsTourLoading] = useState(false);
  const [tourScript, setTourScript] = useState<string | null>(null);
  const [currentCollege, setCurrentCollege] = useState<string | null>(null);
  const { toast } = useToast();

  const [selectedProgram, setSelectedProgram] = useState('all');
  const [selectedFacility, setSelectedFacility] = useState('all');
  const [sortKey, setSortKey] = useState<SortKey>('rank_asc');

  const filteredAndSortedColleges = useMemo(() => {
    let colleges = allColleges.filter(college =>
      (college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      college.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedProgram === 'all' || college.programs.includes(selectedProgram)) &&
      (selectedFacility === 'all' || college.facilities.includes(selectedFacility))
    );

    colleges.sort((a, b) => {
        switch (sortKey) {
            case 'name_asc': return a.name.localeCompare(b.name);
            case 'name_desc': return b.name.localeCompare(a.name);
            case 'fees_asc': return a.fees - b.fees;
            case 'fees_desc': return b.fees - a.fees;
            case 'rank_asc': return a.ranking - b.ranking;
            case 'rank_desc': return b.ranking - a.ranking;
            default: return 0;
        }
    });

    return colleges;
  }, [searchTerm, selectedProgram, selectedFacility, sortKey]);
  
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
        <p className="text-muted-foreground">Find information about government colleges across India.</p>
      </div>

      <Card className="p-4 sm:p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div className="lg:col-span-2 space-y-2">
                <Label htmlFor='search-college'>Search College</Label>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        id="search-college"
                        type="text"
                        placeholder="Search by college name or location..."
                        className="w-full pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>
            <div className="space-y-2">
                 <Label>Filter by Program</Label>
                 <Select value={selectedProgram} onValueChange={setSelectedProgram}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="All Programs" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Programs</SelectItem>
                        {allPrograms.map(prog => <SelectItem key={prog} value={prog}>{prog}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
             <div className="space-y-2">
                 <Label>Filter by Facility</Label>
                 <Select value={selectedFacility} onValueChange={setSelectedFacility}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="All Facilities" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Facilities</SelectItem>
                        {allFacilities.map(fac => <SelectItem key={fac} value={fac}>{fac}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
             <div className="lg:col-start-4 space-y-2">
                 <Label>Sort By</Label>
                 <Select value={sortKey} onValueChange={(value) => setSortKey(value as SortKey)}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Sort by..." />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="rank_asc">Ranking: Low to High</SelectItem>
                        <SelectItem value="rank_desc">Ranking: High to Low</SelectItem>
                        <SelectItem value="name_asc">Name: A to Z</SelectItem>
                        <SelectItem value="name_desc">Name: Z to A</SelectItem>
                        <SelectItem value="fees_asc">Fees: Low to High</SelectItem>
                        <SelectItem value="fees_desc">Fees: High to Low</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
      </Card>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredAndSortedColleges.length > 0 ? (
          filteredAndSortedColleges.map((college) => (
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
                 <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1">
                    <span>Rank: #{college.ranking}</span>
                    <span>Fees: ₹{college.fees.toLocaleString()}/year</span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex flex-wrap gap-2">
                  {college.programs.slice(0, 4).map((prog) => (
                    <Badge key={prog} variant="secondary">{prog}</Badge>
                  ))}
                  {college.programs.length > 4 && <Badge variant="secondary">+{college.programs.length - 4} more</Badge>}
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
                            <p className="font-semibold">NIRF Ranking:</p><p>#{college.ranking}</p>
                            <p className="font-semibold">Avg. Annual Fees:</p><p>₹{college.fees.toLocaleString()}</p>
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
            <EmptyState icon={School} title="No Colleges Found" description="No colleges matched your search or filters. Try a different query." />
        )}
      </div>
    </div>
  );
}
