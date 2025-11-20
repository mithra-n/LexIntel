"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";
import { useAuth, useUser } from "@/firebase";
import { initiateEmailSignUp } from "@/firebase/non-blocking-login";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { LoaderCircle } from "lucide-react";
import { onAuthStateChanged, AuthError, User } from "firebase/auth";

export default function RegisterPage() {
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [email, setEmail] = useState("poorani@lexintel.com");
  const [password, setPassword] = useState("password");
  const [fullName, setFullName] = useState("Poorani");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // This effect handles the final redirection once the user object is fully populated
  useEffect(() => {
    if (!isUserLoading && user && user.displayName) {
      toast({
        title: "Account Created!",
        description: "Redirecting to your dashboard.",
      });
      router.push("/dashboard");
    }
  }, [user, isUserLoading, router, toast]);

  // This effect listens for the initial user creation from Firebase
  useEffect(() => {
    if (!auth) return;

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: User | null) => {
      // Once the user is created (even before profile update), we can stop the loading spinner
      if (firebaseUser) {
        setIsSubmitting(false);
      }
    }, (error: AuthError) => {
      // Handle any errors during the auth state listening process itself
      setIsSubmitting(false);
      toast({
        variant: "destructive",
        title: "An unexpected error occurred",
        description: error.message,
      });
    });

    return () => unsubscribe(); // Cleanup the listener
  }, [auth, toast]);


  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;

    setIsSubmitting(true);
    toast({
        title: "Creating Account...",
        description: "Please wait while we set things up for you.",
    });

    // Pass an error-handling callback to the sign-up function
    initiateEmailSignUp(auth, email, password, fullName, (error) => {
      setIsSubmitting(false);
      if (error) {
        const authError = error as AuthError;
        let description = "An unknown error occurred. Please try again.";
        if (authError.code === 'auth/email-already-in-use') {
          description = "This email is already in use. Please try logging in.";
        } else if (authError.code === 'auth/weak-password') {
          description = "The password is too weak. Please use at least 6 characters.";
        }
        toast({
          variant: "destructive",
          title: "Registration Failed",
          description: description
        });
      }
      // Success is handled by the onAuthStateChanged and subsequent useEffect hooks
    });
  };

  // Show a loading state while Firebase is checking auth or if user is logged in
  if (isUserLoading || user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4">
        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Finalizing setup...</p>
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
          <CardTitle className="text-xl">Sign Up</CardTitle>
          <CardDescription>
            Enter your information to create an account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister}>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="full-name">Full name</Label>
                <Input
                  id="full-name"
                  placeholder="Poorani"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>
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
                <Label htmlFor="password">Password</Label>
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
                {isSubmitting ? <LoaderCircle className="animate-spin" /> : 'Create an account'}
              </Button>
              <Button variant="outline" className="w-full" disabled={isSubmitting}>
                Sign up with Google
              </Button>
            </div>
          </form>
          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
