'use client';

import * as React from 'react';
import type { College } from '@/lib/colleges';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Building, GraduationCap, Trophy, CheckCircle, DollarSign, MapPin, Star, X, PlusCircle } from 'lucide-react';
import Link from 'next/link';

interface ComparisonSlotProps {
  college: College | null;
  availableColleges: College[];
  onSelect: (college: College) => void;
  onRemove: () => void;
}

const FeatureRow = ({ icon, label, children }: { icon: React.ReactNode, label: string, children: React.ReactNode }) => (
  <div className="border-t first-of-type:border-t-0 py-3 first-of-type:pt-0 last-of-type:pb-0">
    <div className="flex items-center text-sm font-semibold text-muted-foreground mb-2">
      {icon}
      <span className="ml-2">{label}</span>
    </div>
    <div className="text-base font-medium text-foreground">{children}</div>
  </div>
);

const renderRating = (rating: number) => {
    const roundedRating = Math.round(rating);
    return (
        <div className="flex items-center gap-1 text-amber-400">
            {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-5 w-5 transition-colors ${i < roundedRating ? 'fill-current' : ''}`} />
            ))}
            <span className="ml-2 text-sm text-muted-foreground">({rating.toFixed(1)})</span>
        </div>
    );
}

export default function ComparisonSlot({
  college,
  availableColleges,
  onSelect,
  onRemove,
}: ComparisonSlotProps) {
  const [open, setOpen] = React.useState(false);

  if (!college) {
    return (
      <Card className="w-full h-full min-h-[500px] flex items-center justify-center border-2 border-dashed bg-secondary/20 hover:bg-secondary/30 hover:border-primary transition-colors">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <div className="text-center cursor-pointer p-4">
              <PlusCircle className="h-12 w-12 text-muted-foreground mx-auto" />
              <p className="mt-4 text-lg font-semibold text-muted-foreground">Add College</p>
              <p className="text-sm text-muted-foreground">Select a college to compare</p>
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-[300px] p-0" align="start">
            <Command>
              <CommandInput placeholder="Search colleges..." />
              <CommandList>
                <CommandEmpty>No colleges found.</CommandEmpty>
                <CommandGroup>
                  {availableColleges.map((c) => (
                    <CommandItem
                      key={c.id}
                      value={c.name}
                      onSelect={() => {
                        onSelect(c);
                        setOpen(false);
                      }}
                      className="flex items-center gap-2"
                    >
                      <Building className="h-4 w-4 text-muted-foreground" />
                      <span>{c.name}</span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </Card>
    );
  }

  const image = PlaceHolderImages.find((img) => img.id === college.imageId);

  return (
    <Card className="flex flex-col relative bg-card/50 shadow-md">
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-2 right-2 h-8 w-8 rounded-full z-10 bg-background/50 hover:bg-background"
        onClick={onRemove}
      >
        <X className="h-4 w-4" />
        <span className="sr-only">Remove College</span>
      </Button>
      {image && (
        <div className="relative h-48 w-full">
          <Image
            src={image.imageUrl}
            alt={image.description}
            data-ai-hint={image.imageHint}
            fill
            className="object-cover rounded-t-lg"
          />
        </div>
      )}
      <CardHeader>
        <CardTitle>{college.name}</CardTitle>
        {renderRating(college.rating)}
      </CardHeader>
      <CardContent className="flex-grow flex flex-col">
        <FeatureRow icon={<Building className="h-4 w-4" />} label="Type">{college.type}</FeatureRow>
        <FeatureRow icon={<MapPin className="h-4 w-4" />} label="Location">{college.location}</FeatureRow>
        <FeatureRow icon={<DollarSign className="h-4 w-4" />} label="Annual Fees">{college.annualFees}</FeatureRow>
        <FeatureRow icon={<Trophy className="h-4 w-4" />} label="Admission Cutoff">{college.cutoff}</FeatureRow>
        <FeatureRow icon={<GraduationCap className="h-4 w-4" />} label="Courses Offered">
          <ul className="space-y-1">
            {college.courses.slice(0, 3).map(c => <li key={c} className="text-sm">{c}</li>)}
            {college.courses.length > 3 && <li className="text-sm text-muted-foreground">...and more</li>}
          </ul>
        </FeatureRow>
        <FeatureRow icon={<CheckCircle className="h-4 w-4" />} label="Facilities">
          <div className="flex flex-wrap gap-1.5">
            {college.facilities.map(f => (
              <div key={f} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">{f}</div>
            ))}
          </div>
        </FeatureRow>
      </CardContent>
       <CardFooter>
            <Button variant="outline" className="w-full" asChild>
                <Link href="#">View Full Details</Link>
            </Button>
       </CardFooter>
    </Card>
  );
}
