import { useState } from 'react';
import FollowUpDialog from '../FollowUpDialog';
import { Button } from '@/components/ui/button';

export default function FollowUpDialogExample() {
  const [open, setOpen] = useState(false);

  const questions = [
    { field: 'budget' as const, label: 'Budget (INR)', labelHi: 'बजट (₹)' },
    { field: 'dates' as const, label: 'Travel Dates', labelHi: 'यात्रा तिथियां' },
    { field: 'party' as const, label: 'Number of Travelers', labelHi: 'यात्रियों की संख्या' },
  ];

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Follow-up Dialog</Button>
      <FollowUpDialog
        open={open}
        onClose={() => setOpen(false)}
        questions={questions}
        onSubmit={(answers) => {
          console.log('Answers:', answers);
          setOpen(false);
        }}
        language="en"
      />
    </div>
  );
}
