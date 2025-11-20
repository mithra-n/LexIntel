"use client";

import { useState, useEffect } from "react";
import { notFound } from "next/navigation";
import { documentTemplates, DocumentTemplate } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Download, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function DocumentEditorPage({ params }: { params: { slug: string } }) {
  const { toast } = useToast();
  const [template, setTemplate] = useState<DocumentTemplate | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});

  useEffect(() => {
    const foundTemplate = documentTemplates.find(t => t.slug === params.slug);
    if (foundTemplate) {
      setTemplate(foundTemplate);
      const initialData = foundTemplate.fields.reduce((acc, field) => {
        acc[field.id] = "";
        return acc;
      }, {} as Record<string, string>);
      setFormData(initialData);
    } else {
      notFound();
    }
  }, [params.slug]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };
  
  const handleSave = () => {
    toast({
      title: "Draft Saved!",
      description: "Your document has been saved to your dashboard.",
    })
  }
  
  const handleDownload = () => {
    toast({
      title: "Download Started",
      description: "In a real app, a PDF would be generated for download.",
    })
  }

  if (!template) {
    return <div>Loading...</div>; // Or a skeleton loader
  }

  return (
    <div className="grid md:grid-cols-2 gap-6 items-start">
      <Card>
        <CardHeader>
          <CardTitle>{template.name}</CardTitle>
          <CardDescription>Fill in the details below.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4">
            {template.fields.map(field => (
              <div className="grid gap-2" key={field.id}>
                <Label htmlFor={field.id}>{field.label}</Label>
                {field.type === "textarea" ? (
                  <Textarea
                    id={field.id}
                    placeholder={field.placeholder}
                    value={formData[field.id] || ""}
                    onChange={handleInputChange}
                  />
                ) : (
                  <Input
                    id={field.id}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={formData[field.id] || ""}
                    onChange={handleInputChange}
                  />
                )}
              </div>
            ))}
             <div className="flex gap-2 pt-4">
                <Button onClick={handleSave} type="button">
                  <Save className="mr-2 h-4 w-4" /> Save Draft
                </Button>
                <Button onClick={handleDownload} variant="outline" type="button">
                  <Download className="mr-2 h-4 w-4" /> Download PDF
                </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      
      <Card className="sticky top-20">
        <CardHeader>
          <CardTitle>Preview</CardTitle>
          <CardDescription>This is how your document will appear.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="prose dark:prose-invert max-w-none p-4 border rounded-lg min-h-[400px]"
                 dangerouslySetInnerHTML={{ __html: template.template(formData) }}
            />
        </CardContent>
      </Card>
    </div>
  );
}
