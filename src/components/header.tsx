// src/components/header.tsx
import Link from "next/link";
import { Plane } from "lucide-react";
import { SignIn } from "./sign-in";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-auto flex items-center gap-2">
          <Plane className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg">NomadAI</span>
        </Link>
        <SignIn />
      </div>
    </header>
  );
}
