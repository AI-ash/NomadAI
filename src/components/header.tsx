// src/components/header.tsx
'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from 'next/navigation';
import { Plane, BookOpenCheck } from "lucide-react";
import { Button } from "./ui/button";
import { useTripStore } from "@/store/use-trip-store";
import type { Highlight } from "@/store/use-trip-store";
import { Badge } from "./ui/badge";

export default function Header() {
  const highlightsFromStore = useTripStore((state) => state.highlights);
  const pathname = usePathname();
  
  const [visibleHighlights, setVisibleHighlights] = useState<Highlight[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setVisibleHighlights(highlightsFromStore);
    setIsClient(true);
  }, [highlightsFromStore]);

  const showPlanButton = isClient && visibleHighlights.length > 0 && pathname !== '/';

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-auto flex items-center gap-2 transition-opacity hover:opacity-80">
          <Plane className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">NomadAI</span>
        </Link>
        <nav className="flex items-center gap-2">
          {showPlanButton && (
            <Button asChild className="relative animate-fade-in">
              <Link href="/plan">
                <BookOpenCheck className="h-5 w-5" />
                <span className="hidden sm:inline-block sm:ml-2">Plan Trip</span>
                {visibleHighlights.length > 0 && (
                   <Badge variant="destructive" className="absolute -right-2 -top-2 h-5 w-5 justify-center p-0">{visibleHighlights.length}</Badge>
                )}
              </Link>
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}
