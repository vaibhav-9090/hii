import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { ArrowRight, Briefcase, DollarSign, Route } from 'lucide-react';
import Link from 'next/link';

const pathways = [
    {
        slug: 'software-engineer',
        title: 'Software Engineer',
        description: 'Design, build, and maintain software systems. A highly in-demand and versatile career path in the tech industry.',
        salaryRange: '₹6 - 25 LPA',
    },
    {
        slug: 'data-scientist',
        title: 'Data Scientist',
        description: 'Analyze complex data to extract valuable business insights. A blend of statistics, computer science, and business acumen.',
        salaryRange: '₹8 - 30 LPA',
    },
    {
        slug: 'product-manager',
        title: 'Product Manager',
        description: 'Lead the development of products from conception to launch. A strategic role that requires market knowledge and leadership.',
        salaryRange: '₹12 - 40 LPA',
    },
    {
        slug: 'digital-marketer',
        title: 'Digital Marketer',
        description: 'Promote brands and products online using SEO, social media, and content marketing strategies.',
        salaryRange: '₹4 - 15 LPA',
    },
];

export default function PathwaysPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <header className="text-center mb-12">
                <h1 className="text-4xl font-bold font-headline">Explore Career Pathways</h1>
                <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Discover various career tracks, understand their requirements, and see what your future could hold.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pathways.map(pathway => (
                    <Card key={pathway.slug} className="flex flex-col hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <div className="flex items-center gap-4 mb-2">
                                <div className="bg-primary/20 p-3 rounded-md">
                                    <Route className="h-6 w-6 text-primary" />
                                </div>
                                <CardTitle className="text-xl">{pathway.title}</CardTitle>
                            </div>
                            <CardDescription>{pathway.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow space-y-4">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <DollarSign className="h-4 w-4" />
                                <strong>Salary Expectation:</strong>
                                <span>{pathway.salaryRange}</span>
                            </div>
                        </CardContent>
                        <CardFooter>
                           <Link href={`/pathways/${pathway.slug}`} className="w-full">
                                <Button className="w-full" variant="outline">
                                    View Pathway <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </CardFooter>
                    </Card>
                ))}
                 <Card className="flex flex-col justify-center items-center text-center bg-primary/10 border-dashed">
                    <Briefcase className="h-10 w-10 text-primary mb-4"/>
                    <h3 className="font-bold text-lg">More Pathways Coming Soon!</h3>
                    <p className="text-sm text-muted-foreground">We are constantly adding new career tracks.</p>
                </Card>
            </div>
        </div>
    );
}
