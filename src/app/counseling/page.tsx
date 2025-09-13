import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Clock, Star } from 'lucide-react';

const counselors = [
    {
        name: 'Dr. Anjali Sharma',
        specialization: 'Engineering & Tech Careers',
        experience: '12+ years',
        rating: 4.9,
        imageId: 'counselor-1',
        skills: ['IIT Admissions', 'Profile Building', 'AI & Data Science', 'US Universities'],
    },
    {
        name: 'Mr. Vikram Singh',
        specialization: 'Commerce & Management',
        experience: '15 years',
        rating: 4.8,
        imageId: 'counselor-2',
        skills: ['CA/CS Guidance', 'MBA Admissions', 'Startup Mentoring', 'Finance Careers'],
    },
    {
        name: 'Ms. Priya Kaur',
        specialization: 'Humanities & Creative Arts',
        experience: '8 years',
        rating: 4.9,
        imageId: 'counselor-3',
        skills: ['UPSC Preparation', 'Design Portfolio', 'Journalism', 'NGO/Social Work'],
    },
];

export default function CounselingPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <header className="text-center mb-12">
                <h1 className="text-4xl font-bold font-headline">Connect with a Counselor</h1>
                <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Get one-on-one guidance from our team of experienced career counselors.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {counselors.map((counselor) => {
                    const image = PlaceHolderImages.find((img) => img.id === counselor.imageId);
                    return (
                        <Card key={counselor.name} className="flex flex-col text-center items-center hover:shadow-xl transition-shadow">
                            <CardHeader className="items-center">
                                {image && (
                                    <Avatar className="w-28 h-28 mb-4 border-4 border-primary/50">
                                        <AvatarImage src={image.imageUrl} alt={counselor.name} />
                                        <AvatarFallback>{counselor.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                )}
                                <CardTitle>{counselor.name}</CardTitle>
                                <CardDescription>{counselor.specialization}</CardDescription>
                                <div className="flex items-center gap-4 pt-2 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <Clock className="h-4 w-4" />
                                        {counselor.experience}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                                        {counselor.rating}
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <div className="flex flex-wrap justify-center gap-2">
                                    {counselor.skills.map((skill) => (
                                        <Badge key={skill} variant="secondary">{skill}</Badge>
                                    ))}
                                </div>
                            </CardContent>
                            <CardFooter className="w-full">
                                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                                    Book a Session
                                </Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
