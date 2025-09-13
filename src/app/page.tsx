import Image from 'next/image';
import LocationSearch from '@/components/location-search';

export default function Home() {
  return (
    <div className="relative flex h-[calc(100vh-4rem)] min-h-[500px] w-full flex-col items-center justify-center">
      <Image
        src="https://picsum.photos/seed/travel/1920/1080"
        alt="Scenic travel background"
        fill
        priority
        className="object-cover"
        data-ai-hint="travel landscape"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex flex-col items-center text-center text-primary-foreground">
        <h1 className="font-headline text-5xl font-bold tracking-tight md:text-7xl">
          NomadAI
        </h1>
        <p className="mt-4 max-w-xl text-lg md:text-xl">
          Your Pocket Travel Guide. Uncover history, fun facts, and personalized
          itineraries for your next adventure.
        </p>
        <LocationSearch />
      </div>
    </div>
  );
}
