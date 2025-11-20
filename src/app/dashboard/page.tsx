import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, FileText, Gavel, Newspaper, Users } from 'lucide-react';
import { newsUpdates } from '@/lib/data';

const featureCards = [
  {
    title: 'Legal Query',
    description: 'Understand complex laws.',
    href: '/dashboard/query',
    icon: <Gavel className="h-6 w-6" />,
  },
  {
    title: 'Document Drafting',
    description: 'Prepare legal drafts.',
    href: '/dashboard/drafting',
    icon: <FileText className="h-6 w-6" />,
  },
  {
    title: 'Find a Lawyer',
    description: 'Connect with professionals.',
    href: '/dashboard/find-lawyer',
    icon: <Users className="h-6 w-6" />,
  },
];

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold font-headline">Welcome, Legal Eagle!</h1>
        <p className="text-muted-foreground">Here's your overview for today.</p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featureCards.map((feature) => (
          <Card key={feature.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{feature.title}</CardTitle>
              <div className="text-muted-foreground">{feature.icon}</div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">{feature.description}</p>
              <Button asChild variant="link" className="px-0">
                <Link href={feature.href}>
                  Go to {feature.title} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Newspaper className="h-5 w-5" /> Recent Case Updates
          </CardTitle>
          <CardDescription>Stay informed with the latest legal developments.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {newsUpdates.slice(0, 3).map((update) => (
              <div key={update.id} className="flex items-start gap-4">
                <div className="flex-1">
                  <p className="font-medium">{update.title}</p>
                  <p className="text-sm text-muted-foreground">{update.summary}</p>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/dashboard/updates">Read More</Link>
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
