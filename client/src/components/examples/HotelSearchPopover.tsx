import { useState } from 'react';
import { HotelSearchPopover } from '../HotelSearchPopover';

export default function HotelSearchPopoverExample() {
  const [open, setOpen] = useState(false);

  const mockHotels = [
    { id: 'h1', name: 'Coorg Valley Resort', tier: 'Mid-range', distanceFromCenter: '2.3 km', pricePerNight: 3500, rating: 4.2 },
    { id: 'h2', name: 'Luxury Hillside Retreat', tier: 'Premium', distanceFromCenter: '1.8 km', pricePerNight: 8500, rating: 4.8 },
    { id: 'h3', name: 'Budget Stay Inn', tier: 'Budget', distanceFromCenter: '3.5 km', pricePerNight: 1500, rating: 3.9 },
    { id: 'h4', name: 'Green Valley Palace', tier: 'Premium', distanceFromCenter: '2.0 km', pricePerNight: 7200, rating: 4.6 },
    { id: 'h5', name: 'Coorg Comfort Lodge', tier: 'Mid-range', distanceFromCenter: '2.8 km', pricePerNight: 3200, rating: 4.1 },
  ];

  return (
    <div className="p-8 bg-background">
      <h3 className="text-lg font-semibold mb-4">Hotel Search Dropdown</h3>
      <p className="text-sm text-muted-foreground mb-6">
        Search and select hotels with distance and pricing info
      </p>
      <HotelSearchPopover
        currentHotel="Coorg Valley Resort"
        onSelect={(hotel) => console.log('Selected:', hotel)}
        hotels={mockHotels}
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  );
}
