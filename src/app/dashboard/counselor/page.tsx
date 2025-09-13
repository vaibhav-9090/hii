import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, BarChart, FileText } from 'lucide-react';

export default function CounselorDashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-12">
        <h1 className="text-4xl font-bold font-headline">Counselor Dashboard</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Manage students, view analytics, and access resources.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Users className="h-6 w-6 text-primary" />
              My Students
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>View and manage the progress of your assigned students.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <BarChart className="h-6 w-6 text-primary" />
              Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>Track trends in career choices and student performance.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <FileText className="h-6 w-6 text-primary" />
              Resources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>Access career counseling guides and materials.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
