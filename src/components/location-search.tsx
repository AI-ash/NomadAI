// src/components/location-search.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { MapPin, LocateFixed, Loader2, Search } from "lucide-react";
import { fetchCityFromCoords } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";

export default function LocationSearch() {
  const [location, setLocation] = useState("");
  const [isLocating, setIsLocating] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (location.trim()) {
      router.push(`/travel/${encodeURIComponent(location.trim())}`);
    }
  };

  const handleGeolocate = () => {
    if (!navigator.geolocation) {
      toast({
        variant: "destructive",
        title: "Geolocation Error",
        description: "Geolocation is not supported by your browser.",
      });
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const result = await fetchCityFromCoords({ latitude, longitude });
        setIsLocating(false);
        if (result.city) {
          setLocation(result.city);
          toast({
            title: "Location Found!",
            description: `Now exploring ${result.city}.`,
          });
        } else {
          toast({
            variant: "destructive",
            title: "Geolocation Error",
            description: result.error || "Could not determine your city.",
          });
        }
      },
      (error) => {
        setIsLocating(false);
        toast({
          variant: "destructive",
          title: "Geolocation Error",
          description: error.message || "Unable to retrieve your location.",
        });
      }
    );
  };

  return (
    <Card className="mt-8 w-full max-w-lg bg-white/10 backdrop-blur-lg border-white/20 text-white shadow-2xl animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
      <CardContent className="p-2 sm:p-4">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <div className="relative flex-1">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
            <Input
              type="text"
              placeholder="e.g., Paris, Tokyo, New York"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="pl-10 text-base bg-white/10 border-white/30 placeholder:text-white/60 focus:bg-white/20 focus:ring-accent h-12 md:h-14"
              aria-label="Location"
            />
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleGeolocate}
            disabled={isLocating}
            className="h-12 w-12 md:h-14 md:w-14 hover:bg-white/20"
          >
            {isLocating ? (
              <Loader2 className="animate-spin" />
            ) : (
              <LocateFixed />
            )}
              <span className="sr-only">Use my current location</span>
          </Button>
          <Button type="submit" size="icon" className="bg-accent text-accent-foreground hover:bg-accent/90 h-12 w-12 md:h-14 md:w-14">
            <Search/>
            <span className="sr-only">Start Exploring</span>
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
