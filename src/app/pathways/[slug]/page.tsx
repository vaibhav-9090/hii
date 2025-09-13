import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Building, DollarSign, GraduationCap, TrendingUp } from 'lucide-react';

// Mock data for a single pathway
const getPathwayData = (slug: string) => {
  const pathways: { [key: string]: any } = {
    'software-engineer': {
      title: 'Software Engineer',
      description: 'Design, develop, and maintain software applications to solve real-world problems. This field combines creativity with technical expertise and is constantly evolving.',
      baseCourse: 'B.Tech in Computer Science',
      tags: ['Technology', 'High Demand', 'Creative'],
      jobs: [
        { role: 'Frontend Developer', salary: '₹6-12 LPA', description: 'Builds user interfaces for websites and applications.' },
        { role: 'Backend Developer', salary: '₹7-15 LPA', description: 'Manages server-side logic, databases, and APIs.' },
        { role: 'Full-Stack Developer', salary: '₹8-20 LPA', description: 'Works on both frontend and backend development.' },
        { role: 'DevOps Engineer', salary: '₹9-25 LPA', description: 'Automates and improves software development and release processes.' },
      ],
      higherStudies: [
        { degree: 'M.Tech in AI & ML', description: 'Specialize in artificial intelligence and machine learning.' },
        { degree: 'MBA in IT Management', description: 'Combine technical skills with business leadership.' },
        { degree: 'Ph.D. in Computer Science', description: 'Pursue research and academia.' },
      ],
      certifications: [
        { name: 'AWS Certified Solutions Architect', provider: 'Amazon' },
        { name: 'Google Certified Professional Cloud Architect', provider: 'Google' },
        { name: 'Certified Kubernetes Administrator (CKA)', provider: 'CNCF' },
      ],
    },
  };
  return pathways[slug] || null;
};

export default function PathwayDetailPage({ params }: { params: { slug: string } }) {
  const pathway = getPathwayData(params.slug);

  if (!pathway) {
    return (
      <div className="container mx-auto text-center py-20">
        <h1 className="text-2xl font-bold">Pathway not found</h1>
        <p className="text-muted-foreground">The career pathway you are looking for does not exist.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <header className="mb-12">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{pathway.baseCourse}</Badge>
          <TrendingUp className="h-5 w-5 text-green-500" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold font-headline mt-4">{pathway.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl">{pathway.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {pathway.tags.map((tag: string) => (
            <Badge key={tag} variant="outline">{tag}</Badge>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Possible Jobs */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Briefcase className="h-6 w-6 text-primary" />
                Potential Job Roles
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pathway.jobs.map((job: any) => (
                  <div key={job.role} className="p-4 rounded-lg border bg-secondary/30">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-lg">{job.role}</h3>
                      <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-medium">
                        <DollarSign className="h-5 w-5" />
                        <span>{job.salary}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{job.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-8 lg:sticky lg:top-24 self-start">
          {/* Higher Studies */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <GraduationCap className="h-6 w-6 text-accent" />
                Higher Studies Options
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {pathway.higherStudies.map((study: any) => (
                  <li key={study.degree} className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0 w-3 h-3 rounded-full bg-accent" />
                    <div>
                      <h4 className="font-semibold">{study.degree}</h4>
                      <p className="text-sm text-muted-foreground">{study.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          
          {/* Certifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Building className="h-6 w-6 text-accent" />
                Top Certifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {pathway.certifications.map((cert: any) => (
                   <li key={cert.name} className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0 w-3 h-3 rounded-full bg-accent" />
                    <div>
                      <h4 className="font-semibold">{cert.name}</h4>
                      <p className="text-sm text-muted-foreground">Provider: {cert.provider}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
