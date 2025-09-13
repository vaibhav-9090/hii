import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, DollarSign, Shield } from 'lucide-react';

export default function ParentDashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-12">
        <h1 className="text-4xl font-bold font-headline">Parent Dashboard</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Support your child's journey to a bright future.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Lightbulb className="h-6 w-6 text-primary" />
              Understand Pathways
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>Learn about different career options for your child.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <DollarSign className="h-6 w-6 text-primary" />
              Financial Planning
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>Explore scholarships and financial aid information.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Shield className="h-6 w-6 text-primary" />
              Child's Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>View your child's quiz results and saved preferences.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
