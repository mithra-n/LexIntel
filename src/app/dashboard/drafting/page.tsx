import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { documentTemplates } from "@/lib/data";
import placeholderImages from "@/lib/placeholder-images.json";

export default function DraftingPage() {

  const getImageForDoc = (slug: string) => {
    const id = `doc-${slug}`;
    return placeholderImages.placeholderImages.find(p => p.id === id);
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Document Drafting</h1>
        <p className="text-muted-foreground">Select a template to begin drafting your legal document.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {documentTemplates.map((template) => {
          const image = getImageForDoc(template.slug);
          return (
            <Link href={`/dashboard/drafting/${template.slug}`} key={template.slug}>
              <Card className="flex flex-col h-full hover:border-primary transition-colors">
                <CardHeader>
                  {image && (
                    <div className="relative h-32 w-full overflow-hidden rounded-t-lg mb-4">
                      <Image
                        src={image.imageUrl}
                        alt={template.name}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <CardTitle>{template.name}</CardTitle>
                  <CardDescription>{template.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex items-end justify-between">
                  <span className="text-sm font-semibold text-primary">
                    Start Drafting
                  </span>
                  <ArrowRight className="h-4 w-4 text-primary" />
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
