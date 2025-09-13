// src/components/location-search.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { MapPin, LocateFixed, Loader2 } from "lucide-react";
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
          <div className="flex gap-2">
             <Button
              type="button"
              variant="outline"
              onClick={handleGeolocate}
              disabled={isLocating}
              className="w-1/3 bg-card/80 border-white/40"
            >
              {isLocating ? (
                <Loader2 className="animate-spin" />
              ) : (
                <LocateFixed />
              )}
               <span className="sr-only">Use my current location</span>
            </Button>
            <Button type="submit" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 w-2/3">
              Start Exploring
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
