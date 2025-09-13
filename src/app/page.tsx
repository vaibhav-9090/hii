import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, BrainCircuit, Building, GraduationCap, PlayCircle, Route } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');
  const quizImage = PlaceHolderImages.find((img) => img.id === 'quiz-card');
  const explorerImage = PlaceHolderImages.find((img) => img.id === 'explorer-card');
  const pathwaysImage = PlaceHolderImages.find((img) => img.id === 'pathways-card');
  const videoThumbnail = PlaceHolderImages.find((img) => img.id === 'video-thumbnail');

  const features = [
    {
      title: 'Gamified Career Quiz',
      description: 'Discover your strengths and interests with our fun, interactive quiz to find the perfect career path.',
      icon: <BrainCircuit className="h-8 w-8 text-primary" />,
      image: quizImage,
      link: '/quiz',
    },
    {
      title: 'College & Course Explorer',
      description: 'Search and compare thousands of government and private colleges. Filter by fees, facilities, and more.',
      icon: <Building className="h-8 w-8 text-primary" />,
      image: explorerImage,
      link: '/explorer',
    },
    {
      title: 'Dynamic Career Pathways',
      description: 'From course to career, map out your entire journey, including jobs, salaries, and future growth.',
      icon: <Route className="h-8 w-8 text-primary" />,
      image: pathwaysImage,
      link: '/pathways',
    },
  ];

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full relative">
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10"></div>
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="relative z-20 container mx-auto flex flex-col items-center justify-center min-h-[70vh] text-center text-white px-4">
          <div className="bg-black/50 backdrop-blur-sm p-8 rounded-lg">
            <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 tracking-tight">
              Your Career Journey Starts Here
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80 mb-8">
              Aarambh provides personalized career and education guidance for students and parents to build a brighter future.
            </p>
            <Link href="/quiz">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section id="features" className="w-full py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">A Compass for Your Future</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
              We provide the tools and insights you need to make informed decisions about your education and career.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="bg-card overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
                {feature.image && (
                   <div className="relative h-48 w-full">
                    <Image
                      src={feature.image.imageUrl}
                      alt={feature.image.description}
                      data-ai-hint={feature.image.imageHint}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center gap-4">
                    {feature.icon}
                    <CardTitle className="text-xl font-headline">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
                <div className="p-6 pt-0">
                  <Link href={feature.link}>
                    <Button variant="outline" className="w-full">
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Explainer Video Section */}
      <section className="w-full py-16 lg:py-24 bg-secondary/50">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div className="text-left">
                <h2 className="text-3xl md:text-4xl font-headline font-bold">Why Graduation Matters</h2>
                <p className="text-muted-foreground mt-4 max-w-xl">
                    A degree is more than just a piece of paper. It's a gateway to better opportunities, higher earning potential, and personal growth. Watch our short video to understand the tangible benefits of pursuing higher education and how Aarambh can guide you.
                </p>
                <div className="mt-6 flex items-center gap-4">
                    <GraduationCap className="h-10 w-10 text-accent"/>
                    <div>
                        <h3 className="font-bold">Unlock Your Potential</h3>
                        <p className="text-sm text-muted-foreground">Higher education for a secure future.</p>
                    </div>
                </div>
            </div>
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl group cursor-pointer">
                {videoThumbnail && (
                    <Image
                        src={videoThumbnail.imageUrl}
                        alt={videoThumbnail.description}
                        data-ai-hint={videoThumbnail.imageHint}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                )}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <PlayCircle className="h-20 w-20 text-white/80 transition-all duration-300 group-hover:text-white group-hover:scale-110"/>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
