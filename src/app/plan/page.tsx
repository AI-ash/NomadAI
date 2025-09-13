// src/app/plan/page.tsx

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PlanPage() {
  return (
    <div className="container py-8">
      <div className="mb-6">
        <h1 className="font-headline text-4xl font-bold">
          Plan Your Trip
        </h1>
        <p className="text-muted-foreground text-lg">
          Review your selections and generate your personalized itinerary.
        </p>
      </div>
      <Card>
        <CardHeader>
            <CardTitle className="font-headline text-2xl">Coming Soon</CardTitle>
            <CardDescription>This is where you'll be able to see your selected highlights and finalize your trip details.</CardDescription>
        </CardHeader>
        <CardContent>
            <p>Work in progress!</p>
        </CardContent>
      </Card>
    </div>
  );
}
