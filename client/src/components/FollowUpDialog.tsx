import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { motion } from 'framer-motion';
import { Calendar, Users, IndianRupee, Train } from 'lucide-react';

interface FollowUpQuestion {
  field: 'budget' | 'dates' | 'party' | 'transport';
  label: string;
  labelHi: string;
}

interface FollowUpDialogProps {
  open: boolean;
  onClose: () => void;
  questions: FollowUpQuestion[];
  onSubmit: (answers: Record<string, string>) => void;
  language: 'en' | 'hi';
}

const icons = {
  budget: IndianRupee,
  dates: Calendar,
  party: Users,
  transport: Train,
};

export default function FollowUpDialog({
  open,
  onClose,
  questions,
  onSubmit,
  language,
}: FollowUpDialogProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleSubmit = () => {
    onSubmit(answers);
    setAnswers({});
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            {language === 'en' ? 'A few quick questions' : 'कुछ त्वरित प्रश्न'}
          </DialogTitle>
          <DialogDescription>
            {language === 'en'
              ? 'Help us create the perfect itinerary for you'
              : 'हम आपके लिए सही यात्रा योजना बनाने में मदद करें'}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          {questions.map((q, idx) => {
            const Icon = icons[q.field];
            return (
              <motion.div
                key={q.field}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="space-y-2"
              >
                <Label htmlFor={q.field} className="flex items-center gap-2 text-sm font-medium">
                  <Icon className="h-4 w-4" />
                  {language === 'en' ? q.label : q.labelHi}
                </Label>
                <Input
                  id={q.field}
                  value={answers[q.field] || ''}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [q.field]: e.target.value }))
                  }
                  className="h-11"
                  data-testid={`input-${q.field}`}
                />
              </motion.div>
            );
          })}
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={onClose} className="flex-1" data-testid="button-cancel">
            {language === 'en' ? 'Cancel' : 'रद्द करें'}
          </Button>
          <Button onClick={handleSubmit} className="flex-1" data-testid="button-confirm">
            {language === 'en' ? 'Continue' : 'जारी रखें'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
