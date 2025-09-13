import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Star } from 'lucide-react';

const counselors = [
  {
    name: 'Dr. Anjali Sharma',
    avatar: 'https://i.pravatar.cc/150?img=1',
    specialties: ['Engineering', 'Technology', 'Study Abroad'],
    experience: '12+ years',
    rating: 4.9,
    reviews: 84,
  },
  {
    name: 'Mr. Rohan Gupta',
    avatar: 'https://i.pravatar.cc/150?img=2',
    specialties: ['Commerce', 'Finance', 'CA/CS'],
    experience: '10 years',
    rating: 4.8,
    reviews: 72,
  },
  {
    name: 'Ms. Priya Singh',
    avatar: 'https://i.pravatar.cc/150?img=3',
    specialties: ['Arts & Humanities', 'UPSC', 'Creative Careers'],
    experience: '8 years',
    rating: 4.9,
    reviews: 65,
  },
   {
    name: 'Mr. Sameer Khan',
    avatar: 'https://i.pravatar.cc/150?img=4',
    specialties: ['Diploma Courses', 'Skill Development', 'Vocational Training'],
    experience: '15+ years',
    rating: 4.7,
    reviews: 91,
  },
];

export default function CounselingPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">Connect with an Expert Counselor</h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
          Get personalized guidance from our experienced career counselors to navigate your future with confidence.
        </p>
      </header>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {counselors.map((counselor) => (
          <Card key={counselor.name} className="flex flex-col hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="items-center text-center">
              <Avatar className="w-24 h-24 mb-4 border-4 border-primary/50">
                <AvatarImage src={counselor.avatar} alt={counselor.name} />
                <AvatarFallback>{counselor.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <CardTitle>{counselor.name}</CardTitle>
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-semibold">{counselor.rating}</span>
                <span className="text-sm text-muted-foreground">({counselor.reviews} reviews)</span>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div className="text-sm text-muted-foreground text-center">
                <strong>Experience:</strong> {counselor.experience}
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-center">Specializes in:</h4>
                <div className="flex flex-wrap justify-center gap-2">
                  {counselor.specialties.map(spec => (
                    <Badge key={spec} variant="secondary">{spec}</Badge>
                  ))}
                </div>
              </div>
              <ul className="space-y-2 pt-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 mt-0.5 text-green-500 flex-shrink-0" />
                  <span>One-on-one video sessions</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 mt-0.5 text-green-500 flex-shrink-0" />
                  <span>Personalized roadmap creation</span>
                </li>
                 <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 mt-0.5 text-green-500 flex-shrink-0" />
                  <span>Doubts and Q&A clearing</span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Book a Session</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
