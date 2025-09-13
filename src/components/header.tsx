// src/components/header.tsx
'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import { Plane, BookOpenCheck } from "lucide-react";
import { SignIn } from "./sign-in";
import { Button } from "./ui/button";
import { useTripStore } from "@/store/use-trip-store";
import type { Highlight } from "@/ai/flows/generate-location-overview";

export default function Header() {
  // Get the store's state and actions
  const highlightsFromStore = useTripStore((state) => state.highlights);
  
  // Local state to hold highlights, ensuring it's only populated on the client
  const [visibleHighlights, setVisibleHighlights] = useState<Highlight[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // When the component mounts on the client, update the local state
    // with the highlights from the Zustand store (which reads from sessionStorage).
    setVisibleHighlights(highlightsFromStore);
    setIsClient(true);
  }, [highlightsFromStore]);


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-auto flex items-center gap-2">
          <Plane className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg">NomadAI</span>
        </Link>
        <nav className="flex items-center gap-2">
          {isClient && visibleHighlights.length > 0 && (
            <Button asChild variant="ghost">
              <Link href="/plan">
                <BookOpenCheck />
                <span className="hidden sm:inline-block sm:ml-2">Plan Trip</span>
              </Link>
            </Button>
          )}
          <SignIn />
        </nav>
      </div>
    </header>
  );
}
