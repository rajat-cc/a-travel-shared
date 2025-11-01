import { useState } from 'react';
import { FollowUpDialog } from '../FollowUpDialog';
import { Button } from '@/components/ui/button';

export default function FollowUpDialogExample() {
  const [open, setOpen] = useState(false);

  const questions = [
    { id: 'budget', label: 'What is your budget (INR)?', type: 'number' as const },
    { id: 'adults', label: 'Number of adults', type: 'number' as const },
    { id: 'transport', label: 'Preferred mode of transport', type: 'select' as const, options: ['Flight', 'Train', 'Bus'] },
    { id: 'hotel', label: 'Hotel preference', type: 'select' as const, options: ['Budget', 'Mid-range', 'Premium'] },
  ];

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)} data-testid="button-open-dialog">
        Open Follow-up Dialog
      </Button>
      <FollowUpDialog
        open={open}
        onOpenChange={setOpen}
        questions={questions}
        onSubmit={(answers) => {
          console.log('Answers:', answers);
          setOpen(false);
        }}
      />
    </div>
  );
}
