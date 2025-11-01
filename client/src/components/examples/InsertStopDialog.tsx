import { useState } from 'react';
import InsertStopDialog from '../InsertStopDialog';
import { Button } from '@/components/ui/button';

export default function InsertStopDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Insert Stop Dialog</Button>
      <InsertStopDialog
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={(city) => {
          console.log('Adding stop:', city);
          setOpen(false);
        }}
        availableCities={['Mysuru', 'Bangalore', 'Madikeri', 'Hassan']}
        language="en"
      />
    </div>
  );
}
