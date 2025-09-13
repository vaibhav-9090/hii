'use client';

import { useState } from 'react';
import type { College } from '@/lib/colleges';
import { colleges } from '@/lib/colleges';
import ComparisonSlot from '@/components/compare/comparison-slot';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ComparePage() {
  const [selectedColleges, setSelectedColleges] = useState<(College | null)[]>([
    null,
    null,
  ]);

  const handleSelectCollege = (college: College, index: number) => {
    const newSelection = [...selectedColleges];
    // Avoid adding duplicates
    if (newSelection.some(c => c?.id === college.id)) return;
    newSelection[index] = college;
    setSelectedColleges(newSelection);
  };

  const handleRemoveCollege = (index: number) => {
    const newSelection = [...selectedColleges];
    newSelection[index] = null;
    setSelectedColleges(newSelection);
  };

  const handleAddSlot = () => {
    if (selectedColleges.length < 4) {
      setSelectedColleges([...selectedColleges, null]);
    }
  };

  const availableColleges = colleges.filter(
    (c) => !selectedColleges.some((sc) => sc?.id === c.id)
  );

  let gridColsClass = 'lg:grid-cols-2';
  switch (selectedColleges.length) {
    case 1:
      gridColsClass = 'lg:grid-cols-1';
      break;
    case 2:
      gridColsClass = 'lg:grid-cols-2';
      break;
    case 3:
      gridColsClass = 'lg:grid-cols-3';
      break;
    case 4:
      gridColsClass = 'lg:grid-cols-4';
      break;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">Compare Colleges</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Select up to 4 colleges to see a side-by-side comparison.
        </p>
      </header>

      <div className="flex flex-col items-center">
        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${gridColsClass} gap-6 w-full max-w-7xl mx-auto`}
        >
          {selectedColleges.map((college, index) => (
            <ComparisonSlot
              key={index}
              college={college}
              availableColleges={availableColleges}
              onSelect={(c) => handleSelectCollege(c, index)}
              onRemove={() => handleRemoveCollege(index)}
            />
          ))}
        </div>
        {selectedColleges.length < 4 && (
          <Button onClick={handleAddSlot} variant="outline" className="mt-8">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add another college to compare
          </Button>
        )}
      </div>
    </div>
  );
}
