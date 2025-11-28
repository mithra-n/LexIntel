'use client';

import { useEffect, useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import { Lawyer } from '@/lib/data';
import placeholderImages from '@/lib/placeholder-images.json';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Star, Mail, Phone, Calendar, LoaderCircle } from 'lucide-react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

export default function ContactLawyerPage() {
  const params = useParams();
  const { toast } = useToast();
  const firestore = useFirestore();
  const lawyerId = typeof params.id === 'string' ? params.id : '';

  const lawyerRef = useMemoFirebase(
    () => (firestore && lawyerId ? doc(firestore, 'lawyers', lawyerId) : null),
    [firestore, lawyerId]
  );
  const { data: lawyer, isLoading: isLoadingLawyer, error } = useDoc<Lawyer>(lawyerRef);

  useEffect(() => {
    if (error) {
      console.error("Error fetching lawyer:", error);
      notFound();
    }
  }, [error]);

  const getLawyerAvatar = (avatarId: string | undefined) => {
    if (!avatarId) return undefined;
    return placeholderImages.placeholderImages.find((p) => p.id === avatarId);
  };
  
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
        title: "Message Sent!",
        description: `Your message has been sent to ${lawyer?.name}.`
    });
    // Reset form if needed
    (e.target as HTMLFormElement).reset();
  }

  if (isLoadingLawyer) {
    return (
        <div>
             <div className="mb-4">
                <Skeleton className="h-10 w-36" />
            </div>
             <div className="grid md:grid-cols-3 gap-8 items-start">
                 <div className="md:col-span-1 flex flex-col gap-6">
                    <Card>
                        <CardHeader className="items-center text-center">
                            <Skeleton className="h-24 w-24 rounded-full mb-4" />
                            <Skeleton className="h-8 w-40 mb-2" />
                            <Skeleton className="h-4 w-32" />
                        </CardHeader>
                        <CardContent>
                            <Skeleton className="h-px w-full my-4" />
                             <div className="space-y-4">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-16 w-full" />
                            </div>
                            <Skeleton className="h-px w-full my-4" />
                            <div className="flex justify-around">
                                <Skeleton className="h-10 w-10" />
                                <Skeleton className="h-10 w-10" />
                                <Skeleton className="h-10 w-10" />
                            </div>
                        </CardContent>
                    </Card>
                 </div>
                 <div className="md:col-span-2">
                     <Card>
                         <CardHeader>
                            <Skeleton className="h-8 w-48 mb-2" />
                            <Skeleton className="h-4 w-full" />
                         </CardHeader>
                         <CardContent className="space-y-4">
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-36 w-full" />
                            <Skeleton className="h-10 w-28" />
                         </CardContent>
                     </Card>
                 </div>
             </div>
        </div>
    );
  }

  if (!lawyer && !isLoadingLawyer) {
    notFound();
  }

  
  const avatar = getLawyerAvatar(lawyer?.avatarId);

  return (
    <div>
        <div className="mb-4">
            <Button variant="outline" asChild>
                <Link href="/dashboard/find-lawyer">
                    &larr; Back to Search
                </Link>
            </Button>
        </div>
        <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-1 flex flex-col gap-6">
                <Card>
                    <CardHeader className="items-center text-center">
                        <Avatar className="h-24 w-24 mb-4">
                            {avatar && (
                                <AvatarImage src={avatar.imageUrl} alt={lawyer!.name} data-ai-hint={avatar.imageHint} />
                            )}
                            <AvatarFallback className="text-3xl">{lawyer!.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <CardTitle className="text-2xl">{lawyer!.name}</CardTitle>
                        <CardDescription>{lawyer!.specialty}</CardDescription>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground pt-2">
                            <Star className="h-4 w-4 fill-accent text-accent" /> {lawyer!.rating}
                        </div>
                    </CardHeader>
                    <CardContent className="text-sm">
                       <Separator className="my-4" />
                       <div className="space-y-4 text-muted-foreground">
                            <p><strong>Location:</strong> {lawyer!.location}</p>
                            <p><strong>About:</strong> A highly-rated and experienced professional dedicated to client success. Specializing in {lawyer!.specialty} with a proven track record.</p>
                       </div>
                       <Separator className="my-4" />
                       <div className="flex justify-around">
                            <Button variant="outline" size="icon"><Mail className="h-5 w-5" /></Button>
                            <Button variant="outline" size="icon"><Phone className="h-5 w-5" /></Button>
                            <Button variant="outline" size="icon"><Calendar className="h-5 w-5" /></Button>
                       </div>
                    </CardContent>
                </Card>
            </div>
            <div className="md:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Contact {lawyer!.name}</CardTitle>
                        <CardDescription>Send a message directly to inquire about their services.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-4" onSubmit={handleSendMessage}>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Your Name</Label>
                                    <Input id="name" placeholder="John Doe" required/>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Your Email</Label>
                                    <Input id="email" type="email" placeholder="john@example.com" required/>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="subject">Subject</Label>
                                <Input id="subject" placeholder="Legal Inquiry" required/>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="message">Message</Label>
                                <Textarea id="message" placeholder="Please provide a brief description of your legal needs..." className="min-h-[150px]" required/>
                            </div>
                            <Button type="submit">Send Message</Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
}
