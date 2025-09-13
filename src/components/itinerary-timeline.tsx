// src/components/itinerary-timeline.tsx
'use client';

import type { Itinerary } from '@/ai/flows/create-personalized-itinerary';
import * as LucideIcons from 'lucide-react';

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
        <div className="space-y-12">
            {itinerary.itinerary.map((day, dayIndex) => (
                <div key={dayIndex} className="animate-fade-in-up" style={{ animationDelay: `${dayIndex * 0.1}s` }}>
                    <h2 className="text-2xl font-bold tracking-tight mb-4 text-primary">{day.title}</h2>
                    <div className="flow-root">
                        <ul className="-mb-8">
                            {day.events.map((event, eventIndex) => (
                                <li key={eventIndex}>
                                    <div className="relative pb-8">
                                        {eventIndex !== day.events.length - 1 ? (
                                            <span className="absolute left-5 top-5 -ml-px h-full w-0.5 bg-border" aria-hidden="true" />
                                        ) : null}
                                        <div className="relative flex items-start space-x-4">
                                            <div>
                                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center ring-8 ring-background">
                                                    <DynamicIcon name={event.icon} className="h-5 w-5 text-primary" />
                                                </div>
                                            </div>
                                            <div className="min-w-0 flex-1 pt-1.5">
                                                <p className="text-sm font-semibold text-muted-foreground">{event.time}</p>
                                                <p className="mt-0.5 text-base text-foreground">{event.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            ))}
        </div>
    )
}
