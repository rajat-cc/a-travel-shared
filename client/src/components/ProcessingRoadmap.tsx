import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Check, Loader2, X, Plane, Hotel, MapPin, Cloud } from 'lucide-react';

interface Step {
  id: string;
  label: string;
  labelHi: string;
  icon: any;
  status: 'pending' | 'processing' | 'completed';
}

interface ProcessingRoadmapProps {
  onComplete: () => void;
  onCancel: () => void;
  language: 'en' | 'hi';
}

export default function ProcessingRoadmap({ onComplete, onCancel, language }: ProcessingRoadmapProps) {
  //todo: remove mock functionality
  const [steps, setSteps] = useState<Step[]>([
    { id: 'transport', label: 'Finding best flights & trains', labelHi: 'सर्वोत्तम उड़ानें और ट्रेनें ढूंढ रहे हैं', icon: Plane, status: 'processing' },
    { id: 'lodging', label: 'Selecting ideal hotels', labelHi: 'आदर्श होटल चुन रहे हैं', icon: Hotel, status: 'pending' },
    { id: 'places', label: 'Curating top attractions', labelHi: 'शीर्ष आकर्षण तैयार कर रहे हैं', icon: MapPin, status: 'pending' },
    { id: 'weather', label: 'Checking weather conditions', labelHi: 'मौसम की स्थिति की जाँच कर रहे हैं', icon: Cloud, status: 'pending' },
  ]);
  
  const [progress, setProgress] = useState(0);
  const [cancelled, setCancelled] = useState(false);

  useEffect(() => {
    if (cancelled) return;

    const stepDuration = 1500;
    let currentStepIndex = 0;

    const timer = setInterval(() => {
      if (currentStepIndex < steps.length) {
        setSteps(prev => prev.map((step, idx) => {
          if (idx === currentStepIndex) return { ...step, status: 'completed' as const };
          if (idx === currentStepIndex + 1) return { ...step, status: 'processing' as const };
          return step;
        }));
        
        currentStepIndex++;
        setProgress((currentStepIndex / steps.length) * 100);
        
        if (currentStepIndex === steps.length) {
          setTimeout(() => {
            onComplete();
          }, 800);
        }
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [cancelled, steps.length, onComplete]);

  const handleCancel = () => {
    setCancelled(true);
    onCancel();
  };

  const t = {
    en: {
      title: 'Creating Your Itineraries',
      subtitle: 'This will take just a moment...',
      cancel: 'Stop Processing',
    },
    hi: {
      title: 'आपकी यात्रा योजनाएं बना रहे हैं',
      subtitle: 'इसमें बस एक पल लगेगा...',
      cancel: 'प्रोसेसिंग रोकें',
    },
  }[language];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-6xl mx-auto px-4 py-20"
    >
      <div className="text-center mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold mb-3 tracking-tight"
        >
          {t.title}
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-muted-foreground"
        >
          {t.subtitle}
        </motion.p>
      </div>

      {/* Timeline */}
      <div className="relative px-16">
        {/* Connecting Line - positioned to go through circle centers */}
        <div className="absolute left-[calc(12.5%+40px)] right-[calc(12.5%+40px)] top-[40px] h-[2px] bg-border/30" />
        
        {/* Animated Progress Line */}
        <motion.div 
          className="absolute left-[calc(12.5%+40px)] top-[40px] h-[2px] bg-gradient-to-r from-primary to-primary shadow-md shadow-primary/20"
          style={{ 
            width: `calc(${progress}% * 0.75 / 100 * (100% - 80px))` 
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />

        {/* Steps */}
        <div className="relative flex justify-between items-start">
          {steps.map((step, idx) => {
            const isActive = step.status === 'processing';
            const isCompleted = step.status === 'completed';
            const isPending = step.status === 'pending';

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                className="flex flex-col items-center gap-6 relative"
                style={{ width: '25%' }}
              >
                {/* Circle with rotating ring */}
                <div className="relative">
                  {/* Rotating ring for active step */}
                  {isActive && (
                    <motion.div
                      className="absolute -inset-2 rounded-full"
                      style={{
                        background: 'conic-gradient(from 0deg, transparent 0%, transparent 70%, hsl(var(--primary)) 100%)',
                      }}
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    />
                  )}
                  
                  {/* Main Circle */}
                  <div
                    className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 ${
                      isCompleted
                        ? 'bg-green-600/20 border-[3px] border-green-500'
                        : isActive
                        ? 'bg-primary/20 border-[3px] border-primary'
                        : 'bg-background border-[3px] border-border/40'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-9 w-9 text-green-500 stroke-[3]" />
                    ) : isActive ? (
                      <step.icon className="h-9 w-9 text-primary" />
                    ) : (
                      <step.icon className="h-9 w-9 text-muted-foreground/40" />
                    )}
                  </div>
                </div>

                {/* Label */}
                <p className={`text-sm font-medium text-center leading-tight transition-colors ${
                  isPending ? 'text-muted-foreground/50' : 'text-foreground'
                }`}>
                  {language === 'en' ? step.label : step.labelHi}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom Controls */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-20 flex justify-center"
      >
        <Button
          variant="outline"
          onClick={handleCancel}
          className="gap-2 h-11 px-6 rounded-xl hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-all"
          data-testid="button-cancel-processing"
        >
          <X className="h-4 w-4" />
          {t.cancel}
        </Button>
      </motion.div>
    </motion.div>
  );
}
