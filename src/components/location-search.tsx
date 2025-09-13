"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { MapPin } from "lucide-react";

export default function LocationSearch() {
  const [location, setLocation] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (location.trim()) {
      router.push(`/travel/${encodeURIComponent(location.trim())}`);
    }
  };

  return (
    <Card className="mt-8 w-full max-w-md bg-card/80 backdrop-blur-sm border-white/20 text-card-foreground">
      <CardHeader>
        <CardTitle className="text-center text-xl font-headline">
          Where to next?
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="e.g., Paris, Tokyo, New York"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="pl-10 text-base"
              aria-label="Location"
            />
          </div>
          <Button type="submit" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            Start Exploring
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
