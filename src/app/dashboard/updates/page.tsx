import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { newsUpdates } from "@/lib/data";

export default function UpdatesPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Case & News Updates</h1>
        <p className="text-muted-foreground">The latest developments in the legal world.</p>
      </div>
      <div className="grid gap-6">
        {newsUpdates.map((update) => (
          <Card key={update.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                  <div>
                    <Badge variant="secondary" className="mb-2">{update.category}</Badge>
                    <CardTitle>{update.title}</CardTitle>
                  </div>
                  <p className="text-sm text-muted-foreground whitespace-nowrap">{new Date(update.date).toLocaleDateString()}</p>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>{update.summary}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
