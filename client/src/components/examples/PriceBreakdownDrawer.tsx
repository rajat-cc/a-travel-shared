import { useState } from 'react';
import { PriceBreakdownDrawer } from '../PriceBreakdownDrawer';
import { Button } from '@/components/ui/button';

export default function PriceBreakdownDrawerExample() {
  const [open, setOpen] = useState(false);

  const mockLineItems = [
    { label: 'Round-trip Flights (Chandigarh - Coorg)', amountInr: 18500 },
    { label: 'Hotel Stay (4 nights) - Mid-range', amountInr: 16000 },
    { label: 'Local Transport & Activities', amountInr: 5500 },
    { label: 'Meals & Miscellaneous', amountInr: 4000 },
    { label: 'Buffer (5%)', amountInr: 2000 },
  ];

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)} data-testid="button-open-drawer">
        Open Price Breakdown
      </Button>
      <PriceBreakdownDrawer
        open={open}
        onOpenChange={setOpen}
        lineItems={mockLineItems}
        totalInr={46000}
        title="Balanced Adventure - Breakdown"
      />
    </div>
  );
}
