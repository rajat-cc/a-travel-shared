import { useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AlertTriangle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DisclaimerBannerProps {
  language: 'en' | 'hi';
}

export default function DisclaimerBanner({ language }: DisclaimerBannerProps) {
  const [visible, setVisible] = useState(true);

  const t = {
    en: {
      message: 'Prices simulated for demo. No live availability.',
    },
    hi: {
      message: 'डेमो के लिए सिम्युलेटेड कीमतें। कोई लाइव उपलब्धता नहीं।',
    },
  }[language];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4"
        >
          <Alert className="backdrop-blur-sm bg-background/95 border-amber-500/50 shadow-lg">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <AlertDescription className="flex-1 text-sm">{t.message}</AlertDescription>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 shrink-0"
                onClick={() => setVisible(false)}
                data-testid="button-dismiss-disclaimer"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </Alert>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
