'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';
import { useAuth, useUser } from '@/firebase';
import { initiateEmailSignIn } from '@/firebase/non-blocking-login';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { LoaderCircle } from 'lucide-react';
import { onAuthStateChanged, AuthError } from 'firebase/auth';

export default function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [email, setEmail] = useState('eagle@lexintel.com');
  const [password, setPassword] = useState('password');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // If the user data is loaded and the user object exists, redirect.
    if (!isUserLoading && user) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

  useEffect(() => {
    if (!auth) return;

    // This handles the redirect AFTER a successful login. The component that
    // calls initiateEmailSignIn doesn't know when the auth state will change,
    // so we listen for it here globally.
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsSubmitting(false); // Stop submitting once auth state is confirmed
      if (user) {
        toast({
          title: 'Login Successful!',
          description: 'Redirecting to your dashboard.',
        });
        router.push('/dashboard');
      }
    }, (error) => {
      // This error callback in onAuthStateChanged is for listener setup errors, not for sign-in failures.
      // Sign-in errors are caught in the component. We still handle it defensively.
      setIsSubmitting(false);
      const authError = error as AuthError;
      toast({
          variant: 'destructive',
          title: 'An Unexpected Error Occurred',
          description: authError.message,
      });
    });

    return () => unsubscribe();
  }, [auth, router, toast]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) {
       toast({
          variant: "destructive",
          title: "Authentication service is not available.",
        });
      return;
    }

    setIsSubmitting(true);
    // We pass a callback to handle the specific login error
    initiateEmailSignIn(auth, email, password, (error) => {
        setIsSubmitting(false);
        if (error) {
            const authError = error as AuthError;
            if (authError.code === 'auth/invalid-credential' || authError.code === 'auth/user-not-found' || authError.code === 'auth/wrong-password') {
                toast({
                  variant: 'destructive',
                  title: 'Login Failed',
                  description: 'Invalid email or password. Please try again or sign up.',
                });
            } else {
                toast({
                  variant: 'destructive',
                  title: 'An Error Occurred',
                  description: authError.message,
                });
            }
        }
    });
  };

  if (isUserLoading || user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4">
        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4">
      <div className="absolute top-4 left-4">
        <Logo />
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>
            Enter your email below to login to your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link
                    href="#"
                    className="ml-auto inline-block text-sm underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? <LoaderCircle className="animate-spin" /> : 'Login'}
              </Button>
              <Button variant="outline" className="w-full" disabled={isSubmitting}>
                Login with Google
              </Button>
            </div>
          </form>
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="underline">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
