import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Gavel, FileText, Users, Newspaper } from 'lucide-react';
import { newsUpdates } from '@/lib/data';
import { Button } from '@/components/ui/button';

const featureCards = [
  {
    title: 'Lexora Query',
    description: 'Understand complex laws with AI.',
    href: '/dashboard/query',
    icon: <Gavel className="h-10 w-10" />,
  },
  {
    title: 'Lexora Drafts',
    description: 'Prepare legal drafts with templates.',
    href: '/dashboard/drafting',
    icon: <FileText className="h-10 w-10" />,
  },
  {
    title: 'Find a Lawyer',
    description: 'Connect with legal professionals.',
    href: '/dashboard/find-lawyer',
    icon: <Users className="h-10 w-10" />,
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <div className="flex flex-col gap-2 mb-12">
        <h1 className="text-4xl font-bold font-headline">Welcome to Lexora</h1>
        <p className="text-muted-foreground text-lg">How can I help you today?</p>
      </div>
      
      <div className="grid gap-8 md:grid-cols-3 max-w-4xl w-full">
        {featureCards.map((feature) => (
          <Link href={feature.href} key={feature.title} className="block">
            <Card className="h-full hover:border-primary hover:shadow-lg transition-all transform hover:-translate-y-1">
              <CardContent className="p-6 flex flex-col items-center justify-center gap-4">
                <div className="p-4 bg-primary/10 text-primary rounded-full">
                  {feature.icon}
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
