import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Building, Download, FileText, Star, Users } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function StudentDashboardPage() {
    const headerImage = PlaceHolderImages.find((img) => img.id === 'dashboard-header');
    
    const summaryItems = [
        { title: 'Quiz Completed', value: '1', icon: <FileText className="h-6 w-6 text-accent"/>, description: "Your career report is ready" },
        { title: 'Saved Colleges', value: '3', icon: <Building className="h-6 w-6 text-accent"/>, description: "Track your top choices" },
        { title: 'Favorite Pathways', value: '5', icon: <Star className="h-6 w-6 text-accent"/>, description: "Your shortlisted careers" },
        { title: 'Courses Explored', value: '12', icon: <BookOpen className="h-6 w-6 text-accent"/>, description: "Continue your research" },
    ];

    return (
        <div className="bg-background min-h-full">
            <header className="relative py-16 md:py-24 bg-card">
                 {headerImage && (
                    <Image
                        src={headerImage.imageUrl}
                        alt={headerImage.description}
                        data-ai-hint={headerImage.imageHint}
                        fill
                        className="object-cover opacity-20"
                    />
                )}
                <div className="container mx-auto px-4 relative z-10">
                    <h1 className="text-4xl font-bold font-headline">Welcome to your Dashboard</h1>
                    <p className="mt-2 text-lg text-muted-foreground">This is your personal space to plan your future.</p>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                {/* Summary Cards */}
                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {summaryItems.map(item => (
                        <Card key={item.title}>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                                {item.icon}
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{item.value}</div>
                                <p className="text-xs text-muted-foreground">{item.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </section>
                
                {/* Main Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Personalized Report */}
                        <Card className="bg-gradient-to-br from-primary/10 to-card">
                            <CardHeader>
                                <CardTitle>Your Personalized Career Report</CardTitle>
                                <CardDescription>Based on your quiz results, we've compiled a detailed report with career recommendations, college suggestions, and more.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="mb-4">Your top persona: <strong>The Creative Problem Solver</strong></p>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Button>
                                        <Download className="mr-2 h-4 w-4" /> Download Report (PDF)
                                    </Button>
                                    <Link href="/quiz/results">
                                    <Button variant="outline">View Full Analysis</Button>
                                    </Link>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Human Counselor Card */}
                        <Card className="bg-accent/10">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3">
                                    <Users className="h-6 w-6 text-accent" />
                                    Need a Personal Touch?
                                </CardTitle>
                                <CardDescription>Sometimes you need to talk to a real person. Book a session with one of our expert career counselors for one-on-one guidance.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Link href="/counseling">
                                    <Button variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">Find a Counselor</Button>
                                </Link>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column (Quick Actions) */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Link href="/quiz" className="block">
                                <Button variant="secondary" className="w-full justify-start">Retake Career Quiz</Button>
                            </Link>
                            <Link href="/explorer" className="block">
                                <Button variant="secondary" className="w-full justify-start">Explore More Colleges</Button>
                            </Link>
                             <Link href="/pathways" className="block">
                                <Button variant="secondary" className="w-full justify-start">Discover New Pathways</Button>
                            </Link>
                             <Link href="/compare" className="block">
                                <Button variant="secondary" className="w-full justify-start">Compare Colleges</Button>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}
