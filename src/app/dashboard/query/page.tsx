"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, LoaderCircle, Sparkles } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { legalQuery } from "@/ai/flows/legalQueryFlow";
import { useToast } from "@/hooks/use-toast";


export default function QueryPage() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const { toast } = useToast();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    // Update history immediately
    if (!history.includes(query)) {
        setHistory(prevHistory => [query, ...prevHistory]);
    }
    
    setIsLoading(true);
    setResult("");

    try {
      const response = await legalQuery(query);
      setResult(response.explanation);
    } catch (error) {
        console.error(error);
        toast({
            variant: "destructive",
            title: "Uh oh! Something went wrong.",
            description: "Could not generate an explanation. Please try again."
        });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-6 h-full">
      <div className="md:col-span-2 flex flex-col">
        <form onSubmit={handleSearch} className="flex w-full items-center space-x-2">
          <Input
            type="search"
            placeholder="Ask a legal question..."
            className="flex-1"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />} 
            {isLoading ? "Searching..." : "Search"}
          </Button>
        </form>

        <Card className="mt-6 flex-1">
          <CardContent className="p-6 h-full">
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full">
                <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground">Generating explanation...</p>
              </div>
            )}
            {!isLoading && result && (
              <div>
                <div className="flex items-center gap-2 mb-4 text-primary">
                    <Sparkles className="h-5 w-5" />
                    <h2 className="text-xl font-semibold font-headline">AI Response</h2>
                </div>
                <div
                  className="prose dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: result }}
                />
              </div>
            )}
            {!isLoading && !result && (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="p-4 bg-muted rounded-full">
                  <Search className="h-12 w-12 text-muted-foreground" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">IntelGPT</h3>
                <p className="text-muted-foreground">
                  Ask a question to get a simplified legal explanation.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Query History</CardTitle>
          </CardHeader>
          <CardContent>
            {history.length > 0 ? (
              <ul className="space-y-2">
                {history.map((item, index) => (
                  <li key={index}>
                    <Button variant="ghost" className="w-full justify-start text-left h-auto whitespace-normal" onClick={() => setQuery(item)}>
                      {item}
                    </Button>
                    {index < history.length -1 && <Separator className="mt-2" />}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">No queries yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
