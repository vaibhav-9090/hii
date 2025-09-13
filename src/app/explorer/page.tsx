import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Building, Filter, MapPin, Scale, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { colleges } from '@/lib/colleges';

export default function ExplorerPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">College & Course Explorer</h1>
        <p className="mt-2 text-lg text-muted-foreground">Find the perfect place to start your journey.</p>
      </header>

      {/* Filters */}
      <Card className="mb-8">
        <CardHeader className="flex flex-row justify-between items-center">
            <CardTitle className="flex items-center gap-2"><Filter /> Filters</CardTitle>
            <Link href="/compare">
                <Button variant="outline">
                    <Scale className="mr-2 h-4 w-4" />
                    Compare Colleges
                </Button>
            </Link>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <Label htmlFor="search">College Name</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="search" placeholder="e.g., Govt. College..." className="pl-10"/>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Select>
                <SelectTrigger id="location">
                  <SelectValue placeholder="All Locations" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="jammu">Jammu</SelectItem>
                  <SelectItem value="srinagar">Srinagar</SelectItem>
                  <SelectItem value="kashmir">Kashmir</SelectItem>
                   <SelectItem value="leh">Leh</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">College Type</Label>
              <Select>
                <SelectTrigger id="type">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="government">Government</SelectItem>
                  <SelectItem value="private">Private</SelectItem>
                </SelectContent>
              </Select>
            </div>
             <div className="space-y-2">
              <Label htmlFor="course">Course</Label>
              <Select>
                <SelectTrigger id="course">
                  <SelectValue placeholder="Any Course" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="engineering">Engineering</SelectItem>
                  <SelectItem value="arts">Arts</SelectItem>
                   <SelectItem value="science">Science</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Map and College List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* College List */}
        <div className="lg:col-span-2">
           <h2 className="text-2xl font-bold font-headline mb-4">Search Results</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {colleges.map(college => {
                    const image = PlaceHolderImages.find(img => img.id === college.imageId);
                    return (
                        <Card key={college.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                            {image && (
                                <div className="relative h-40 w-full">
                                    <Image src={image.imageUrl} alt={image.description} data-ai-hint={image.imageHint} fill className="object-cover" />
                                </div>
                            )}
                            <CardHeader>
                                <CardTitle className="text-lg">{college.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center text-sm text-muted-foreground gap-2">
                                    <Building className="h-4 w-4" />
                                    <span>{college.type}</span>
                                </div>
                                <div className="flex items-center text-sm text-muted-foreground gap-2 mt-1">
                                    <MapPin className="h-4 w-4" />
                                    <span>{college.location}</span>
                                </div>
                            </CardContent>
                             <CardFooter>
                                <Button variant="outline" className="w-full">View Details</Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </div>
        
        {/* Map */}
        <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold font-headline mb-4">Nearby Colleges</h2>
            <Card className="h-[600px] sticky top-24">
                <div className="bg-muted w-full h-full flex items-center justify-center rounded-lg">
                    <div className="text-center text-muted-foreground p-4">
                        <MapPin className="mx-auto h-12 w-12 mb-4"/>
                        <p className="font-semibold">Map View</p>
                        <p className="text-sm">Interactive map will be displayed here.</p>
                    </div>
                </div>
            </Card>
        </div>
      </div>
    </div>
  );
}
