// src/components/header.tsx
'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import { Plane, BookOpenCheck } from "lucide-react";
import { SignIn } from "./sign-in";
import { Button } from "./ui/button";
import { useTripStore } from "@/store/use-trip-store";

export default function Header() {
  const { highlights } = useTripStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-auto flex items-center gap-2">
          <Plane className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg">NomadAI</span>
        </Link>
        <nav className="flex items-center gap-2">
          {isClient && highlights.length > 0 && (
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
