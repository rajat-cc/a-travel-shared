import { useState } from 'react';
import PriceBreakdownDrawer from '../PriceBreakdownDrawer';
import { Button } from '@/components/ui/button';

export default function PriceBreakdownDrawerExample() {
  const [open, setOpen] = useState(false);

  const lineItems = [
    { label: 'Intercity Transport (Flight)', amountInr: 15675 },
    { label: 'Lodging (3 nights, Mid-tier)', amountInr: 8550 },
    { label: 'Intra-city & Tickets', amountInr: 2850 },
    { label: 'Buffer & Contingency', amountInr: 1425 },
  ];

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Price Breakdown</Button>
      <PriceBreakdownDrawer
        open={open}
        onClose={() => setOpen(false)}
        lineItems={lineItems}
        totalInr={28500}
        language="en"
      />
    </div>
  );
}
