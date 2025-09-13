// src/components/itinerary-timeline.tsx
'use client';

import type { Itinerary } from '@/ai/flows/create-personalized-itinerary';
import * as LucideIcons from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

// A type guard to check if a string is a valid Lucide icon name
function isLucideIcon(name: string): name is keyof typeof LucideIcons {
  return name in LucideIcons;
}

// A component to safely render a Lucide icon by name
const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  if (isLucideIcon(name)) {
    const IconComponent = LucideIcons[name] as React.ElementType;
    return <IconComponent className={className} />;
  }
  // Fallback icon if the name is invalid
  return <LucideIcons.HelpCircle className={className} />;
};


export default function ItineraryTimeline({ itinerary }: { itinerary: Itinerary }) {
    if (!itinerary || !itinerary.itinerary || itinerary.itinerary.length === 0) {
        return null;
    }

    return (
        <div className="space-y-8">
            {itinerary.itinerary.map((day, dayIndex) => (
                <Card key={dayIndex} className="overflow-hidden">
                    <CardHeader>
                       <CardTitle className="font-headline text-2xl">{day.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="relative pl-6">
                            {/* Vertical line */}
                            <div className="absolute left-8 top-0 h-full w-0.5 bg-border" />

                            <div className="space-y-8">
                                {day.events.map((event, eventIndex) => (
                                    <div key={eventIndex} className="relative flex items-start">
                                        {/* Icon and dot */}
                                        <div className="absolute left-0 top-1 flex -translate-x-1/2 items-center justify-center">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                                <DynamicIcon name={event.icon} className="h-4 w-4" />
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="pl-8">
                                            <p className="font-semibold">{event.time}</p>
                                            <p className="text-muted-foreground">{event.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}