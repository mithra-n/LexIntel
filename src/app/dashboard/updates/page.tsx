import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { newsUpdates } from "@/lib/data";
import { ArrowRight } from 'lucide-react';

export default function UpdatesPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Case & News Updates</h1>
        <p className="text-muted-foreground">The latest developments in the legal world.</p>
      </div>
      <div className="grid gap-6">
        {newsUpdates.map((update) => (
          <Link href={`/dashboard/updates/${update.id}`} key={update.id} className="block group">
            <Card className="hover:border-primary transition-colors">
              <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                      <Badge variant="secondary" className="mb-2">{update.category}</Badge>
                      <CardTitle className="group-hover:text-primary transition-colors">{update.title}</CardTitle>
                    </div>
                    <p className="text-sm text-muted-foreground whitespace-nowrap">{new Date(update.date).toLocaleDateString()}</p>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{update.summary}</CardDescription>
                 <div className="flex items-center justify-end text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity mt-2">
                    Read More <ArrowRight className="ml-1 h-4 w-4" />
                 </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
