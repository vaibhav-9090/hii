'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowRight, LogIn } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/components/auth-provider';

export type Role = 'student' | 'parent' | 'counselor';

export default function LoginPage() {
  const [role, setRole] = useState<Role>('student');
  const router = useRouter();
  const { login, userRole } = useAuth();

  const handleLogin = () => {
    login(role);
    router.push(`/dashboard/${role}`);
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-lg hover:shadow-glow transition-shadow duration-500">
        <CardHeader className="text-center">
          <LogIn className="mx-auto h-12 w-12 text-primary" />
          <CardTitle className="text-2xl font-headline mt-4">
            Join Aarambh
          </CardTitle>
          <CardDescription>
            Start your journey to a successful career today.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email or Phone</Label>
            <Input id="email" type="text" placeholder="name@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="otp">One-Time Password (OTP)</Label>
            <div className="flex gap-2">
              <Input
                id="otp"
                type="text"
                placeholder="Enter OTP"
                className="flex-grow"
              />
              <Button variant="outline">Send OTP</Button>
            </div>
          </div>
          <div className="space-y-3">
            <Label>I am a...</Label>
            <RadioGroup
              defaultValue="student"
              onValueChange={(value: Role) => setRole(value)}
              className="grid grid-cols-3 gap-4"
            >
              <div>
                <RadioGroupItem
                  value="student"
                  id="student"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="student"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  Student
                </Label>
              </div>
              <div>
                <RadioGroupItem
                  value="parent"
                  id="parent"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="parent"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  Parent
                </Label>
              </div>
              <div>
                <RadioGroupItem
                  value="counselor"
                  id="counselor"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="counselor"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  Counselor
                </Label>
              </div>
            </RadioGroup>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col">
          <Button className="w-full" onClick={handleLogin}>
            Login / Sign Up <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            By continuing, you agree to our{' '}
            <Link href="#" className="underline">
              Terms of Service
            </Link>
            .
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
