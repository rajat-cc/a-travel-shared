import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface Question {
  id: string;
  label: string;
  type: 'text' | 'number' | 'select';
  options?: string[];
}

interface FollowUpDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  questions: Question[];
  onSubmit: (answers: Record<string, string>) => void;
}

export function FollowUpDialog({ open, onOpenChange, questions, onSubmit }: FollowUpDialogProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentStep, setCurrentStep] = useState(0);

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onSubmit(answers);
      setAnswers({});
      setCurrentStep(0);
    }
  };

  const currentQuestion = questions[currentStep];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]" data-testid="dialog-follow-up">
        <DialogHeader>
          <DialogTitle data-testid="text-dialog-title">Complete Your Trip Details</DialogTitle>
          <DialogDescription data-testid="text-dialog-description">
            Help us understand your preferences better
          </DialogDescription>
        </DialogHeader>
        
        {currentQuestion && (
          <div className="space-y-6 py-4">
            <div className="flex justify-center gap-2 mb-4">
              {questions.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 w-2 rounded-full ${
                    idx === currentStep ? 'bg-primary' : 'bg-muted'
                  }`}
                  data-testid={`indicator-step-${idx}`}
                />
              ))}
            </div>

            <div className="space-y-4">
              <Label htmlFor={currentQuestion.id} className="text-sm font-medium">
                {currentQuestion.label}
              </Label>
              
              {currentQuestion.type === 'select' ? (
                <Select
                  value={answers[currentQuestion.id] || ''}
                  onValueChange={(value) => handleAnswer(currentQuestion.id, value)}
                >
                  <SelectTrigger className="h-12" data-testid={`select-${currentQuestion.id}`}>
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    {currentQuestion.options?.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  id={currentQuestion.id}
                  type={currentQuestion.type}
                  value={answers[currentQuestion.id] || ''}
                  onChange={(e) => handleAnswer(currentQuestion.id, e.target.value)}
                  className="h-12"
                  data-testid={`input-${currentQuestion.id}`}
                />
              )}
            </div>
          </div>
        )}

        <DialogFooter>
          <Button
            onClick={handleNext}
            disabled={!answers[currentQuestion?.id]}
            className="w-full h-12"
            data-testid="button-next"
          >
            {currentStep < questions.length - 1 ? 'Next' : 'Generate Plans'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
