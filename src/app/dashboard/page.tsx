import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Gavel, FileText, Users, Newspaper, ArrowRight } from 'lucide-react';
import { newsUpdates } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const featureCards = [
  {
    title: 'IntelGPT',
    description: 'Understand complex laws with AI.',
    href: '/dashboard/query',
    icon: <Gavel className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Lexora Drafts',
    description: 'Prepare legal drafts with templates.',
    href: '/dashboard/drafting',
    icon: <FileText className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Find a Lawyer',
    description: 'Connect with legal professionals.',
    href: '/dashboard/find-lawyer',
    icon: <Users className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Case Updates',
    description: 'Latest news from the legal world.',
    href: '/dashboard/updates',
    icon: <Newspaper className="h-8 w-8 text-primary" />,
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold font-headline">Welcome to LexIntel</h1>
        <p className="text-muted-foreground text-lg">Your all-in-one legal intelligence platform.</p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {featureCards.map((feature) => (
          <Link href={feature.href} key={feature.title} className="block group">
            <Card className="h-full hover:border-primary hover:shadow-lg transition-all transform hover:-translate-y-1 flex flex-col">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div className="p-3 bg-primary/10 rounded-full">
                    {feature.icon}
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="mt-1">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

       <Card>
        <CardHeader>
          <CardTitle>Recent News & Updates</CardTitle>
          <CardDescription>Stay informed with the latest legal developments.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {newsUpdates.slice(0, 3).map((update) => (
               <Link href={`/dashboard/updates/${update.id}`} key={update.id} className="block group">
                <div className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary">{update.category}</Badge>
                    <p className="text-sm text-muted-foreground">{new Date(update.date).toLocaleDateString()}</p>
                  </div>
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{update.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{update.summary}</p>
                   <div className="flex items-center justify-end text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity mt-2">
                      Read More <ArrowRight className="ml-1 h-4 w-4" />
                   </div>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
