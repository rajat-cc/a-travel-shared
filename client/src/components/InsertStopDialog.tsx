import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Clock, IndianRupee } from 'lucide-react';

interface InsertStopDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (city: string) => void;
  availableCities: string[];
  language: 'en' | 'hi';
}

export default function InsertStopDialog({
  open,
  onClose,
  onConfirm,
  availableCities,
  language,
}: InsertStopDialogProps) {
  const [selectedCity, setSelectedCity] = useState<string>('');

  const t = {
    en: {
      title: 'Insert Intermediate Stop',
      description: 'Add a city between your origin and destination',
      selectCity: 'Select city',
      impact: 'Impact',
      addedTime: '+2h 30m travel time',
      addedCost: '~₹4,500 additional cost',
      cancel: 'Cancel',
      confirm: 'Add Stop',
    },
    hi: {
      title: 'मध्यवर्ती पड़ाव जोड़ें',
      description: 'अपने मूल और गंतव्य के बीच एक शहर जोड़ें',
      selectCity: 'शहर चुनें',
      impact: 'प्रभाव',
      addedTime: '+2घं 30मि यात्रा समय',
      addedCost: '~₹4,500 अतिरिक्त लागत',
      cancel: 'रद्द करें',
      confirm: 'पड़ाव जोड़ें',
    },
  }[language];

  const handleConfirm = () => {
    if (selectedCity) {
      onConfirm(selectedCity);
      setSelectedCity('');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">{t.title}</DialogTitle>
          <DialogDescription>{t.description}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <Select value={selectedCity} onValueChange={setSelectedCity}>
            <SelectTrigger className="h-11" data-testid="select-stop-city">
              <SelectValue placeholder={t.selectCity} />
            </SelectTrigger>
            <SelectContent>
              {availableCities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {selectedCity && (
            <div className="rounded-lg border bg-muted/50 p-4 space-y-2">
              <div className="text-sm font-medium mb-3">{t.impact}</div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{t.addedTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <IndianRupee className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{t.addedCost}</span>
              </div>
            </div>
          )}
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose} data-testid="button-cancel-stop">
            {t.cancel}
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={!selectedCity}
            data-testid="button-confirm-stop"
          >
            {t.confirm}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
