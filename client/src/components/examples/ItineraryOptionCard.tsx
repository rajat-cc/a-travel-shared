import ItineraryOptionCard from '../ItineraryOptionCard';

export default function ItineraryOptionCardExample() {
  const option = {
    id: 'balanced',
    title: 'Balanced Explorer',
    rationale: 'Perfect blend of comfort and value. Stay in mid-tier hotels with good locations, visit 8-10 attractions, and enjoy local experiences without breaking the bank.',
    priceInr: 28500,
    weatherFit: { score: 85, notes: 'Pleasant weather expected' },
    areaFit: { score: 92 },
    nights: 3,
    legs: 2,
    pois: 9,
  };

  return (
    <div className="p-6 max-w-md">
      <ItineraryOptionCard
        option={option}
        onSelect={(id) => console.log('Selected:', id)}
        language="en"
      />
    </div>
  );
}
