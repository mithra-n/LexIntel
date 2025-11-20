import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gavel, FileText, Newspaper, Users, ArrowRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import placeholderImages from "@/lib/placeholder-images.json";

const heroImage = placeholderImages.placeholderImages.find(
  (p) => p.id === "landing-hero"
);

const features = [
  {
    icon: Gavel,
    title: "Legal Query System",
    description: "Get simplified explanations for complex legal topics instantly.",
  },
  {
    icon: FileText,
    title: "Document Drafting",
    description: "Generate standard legal documents using guided templates.",
  },
  {
    icon: Newspaper,
    title: "Live Law Feed",
    description: "Stay updated with the latest legal news, acts, and judgments.",
  },
  {
    icon: Users,
    title: "Find a Lawyer",
    description: "Connect with legal professionals in your vicinity.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Logo />
          <div className="flex flex-1 items-center justify-end space-x-4">
            <nav className="flex items-center space-x-2">
              <ThemeToggle />
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/dashboard">Get Started</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="container grid items-center gap-6 pb-8 pt-6 md:py-10">
          <div className="flex max-w-[980px] flex-col items-start gap-2">
            <h1 className="text-3xl font-extrabold leading-tight tracking-tighter md:text-5xl lg:text-6xl font-headline">
              Simplify Your Legal Journey with{" "}
              <span className="text-primary">LexIntel</span>
            </h1>
            <p className="max-w-[700px] text-lg text-muted-foreground">
              Your all-in-one platform for legal information, document drafting,
              and staying up-to-date with case law.
            </p>
          </div>
          <div className="flex gap-4">
            <Button asChild size="lg">
              <Link href="/dashboard">
                Explore Dashboard <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        <section className="container py-12">
          {heroImage && (
            <div className="relative h-[300px] w-full overflow-hidden rounded-lg md:h-[500px]">
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
            </div>
          )}
        </section>

        <section className="container py-16">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold font-headline">
              A New Era of Legal Assistance
            </h2>
            <p className="text-muted-foreground">
              Everything you need, in one professional platform.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center">
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <feature.icon className="h-8 w-8" />
                  </div>
                </CardHeader>
                <CardContent>
                  <h3 className="mb-2 text-xl font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t">
        <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
          <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
            <Logo />
            <p className="text-center text-sm leading-loose md:text-left">
              Built for clarity in law. © {new Date().getFullYear()} LexIntel.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
