import Image from 'next/image';
import LocationSearch from '@/components/location-search';
import { Plane } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative flex-1 flex h-full min-h-[500px] w-full flex-col items-center justify-center overflow-hidden">
      <Image
        src="https://picsum.photos/seed/travel/1920/1080"
        alt="Scenic travel background"
        fill
        priority
        className="object-cover animate-zoom"
        data-ai-hint="travel landscape"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      <div className="relative z-10 flex flex-col items-center text-center text-primary-foreground p-4 animate-fade-in-up">
        <div className='flex items-center gap-4 mb-4'>
            <Plane className="h-12 w-12 md:h-16 md:w-16 text-white animate-fly" />
        </div>
        <h1 className="font-bold tracking-tighter text-5xl md:text-7xl lg:text-8xl"
          style={{ textShadow: '0 4px 15px rgba(0,0,0,0.5)' }}>
          NomadAI
        </h1>
        <p className="mt-4 max-w-2xl text-base md:text-xl text-white/90"
          style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
          Your AI Pocket Guide. Uncover history, fun facts, and personalized
          itineraries for your next adventure.
        </p>
        <LocationSearch />
      </div>
    </div>
  );
}
