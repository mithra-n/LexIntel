import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Gavel, ArrowRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import placeholderImages from "@/lib/placeholder-images.json";

const heroImage = placeholderImages.placeholderImages.find(
  (p) => p.id === "landing-hero"
);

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
                <Link href="https://lexInteldocs.vercel.app" target="_blank" rel="noopener noreferrer">Get Started</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="relative w-full h-[calc(100vh-3.5rem)]">
          {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
          )}
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative container h-full grid place-items-center text-center">
            <div className="flex max-w-[980px] flex-col items-center gap-4 text-white">
              <h1 className="text-4xl font-extrabold leading-tight tracking-tighter md:text-5xl lg:text-6xl font-headline">
                Simplify Your Legal Journey with{" "}
                <span className="text-primary">LexIntel</span>
              </h1>
              <p className="max-w-[700px] text-lg text-slate-200">
                Your all-in-one platform for legal information, document drafting,
                and staying up-to-date with case law.
              </p>
               <div className="flex gap-4 mt-4">
                  <Button asChild size="lg">
                    <Link href="https://lexInteldocs.vercel.app" target="_blank" rel="noopener noreferrer">
                      Explore Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
            </div>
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
