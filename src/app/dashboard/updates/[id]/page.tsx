'use client';

import { useEffect, useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import { newsUpdates, NewsUpdate } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';

export default function UpdateDetailsPage() {
  const params = useParams();
  const [update, setUpdate] = useState<NewsUpdate | null>(null);

  useEffect(() => {
    if (params.id) {
      const foundUpdate = newsUpdates.find((u) => u.id === params.id);
      if (foundUpdate) {
        setUpdate(foundUpdate);
      } else {
        notFound();
      }
    }
  }, [params.id]);

  if (!update) {
    return <div>Loading...</div>; // Or a skeleton loader
  }

  return (
    <div>
        <div className="mb-4">
            <Button variant="outline" asChild>
                <Link href="/dashboard/updates">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to All Updates
                </Link>
            </Button>
        </div>

        <Card>
            <CardHeader>
                <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary">{update.category}</Badge>
                    <p className="text-sm text-muted-foreground">{new Date(update.date).toLocaleDateString()}</p>
                </div>
                <CardTitle className="text-3xl font-headline">{update.title}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="prose dark:prose-invert max-w-none">
                    <p className='lead'>{update.summary}</p>
                    <p>{update.content}</p>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
