import { ItineraryCard } from '../ItineraryCard';

export default function ItineraryCardExample() {
  const mockItineraries = [
    {
      id: 'frugal',
      title: 'Frugal Explorer',
      rationale: 'Budget-friendly option with essential experiences and comfortable transport.',
      weatherScore: 85,
      areaScore: 78,
      nights: 3,
      legs: 2,
      pois: 8,
      priceInr: 25000,
    },
    {
      id: 'balanced',
      title: 'Balanced Adventure',
      rationale: 'Perfect mix of comfort and experiences with mid-range accommodations.',
      weatherScore: 90,
      areaScore: 88,
      nights: 4,
      legs: 2,
      pois: 10,
      priceInr: 42000,
    },
    {
      id: 'comfort',
      title: 'Premium Comfort',
      rationale: 'Luxury experience with top-tier hotels and exclusive access to attractions.',
      weatherScore: 92,
      areaScore: 95,
      nights: 5,
      legs: 3,
      pois: 12,
      priceInr: 68000,
    },
  ];

  return (
    <div className="p-8 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {mockItineraries.map((itinerary) => (
          <ItineraryCard
            key={itinerary.id}
            {...itinerary}
            onSelect={(id) => console.log('Selected:', id)}
          />
        ))}
      </div>
    </div>
  );
}
