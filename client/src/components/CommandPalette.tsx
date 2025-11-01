import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

interface CommandPaletteProps {
  onSubmit: (prompt: string) => void;
  language: 'en' | 'hi';
}

const translations = {
  en: {
    title: "Plan Your Perfect Trip",
    subtitle: "Tell us where you want to go, and we'll create personalized itineraries with transparent, bundled pricing.",
    placeholder: "i want to go to coorg",
    button: "Plan Trip",
  },
  hi: {
    title: "अपनी परफेक्ट यात्रा की योजना बनाएं",
    subtitle: "हमें बताएं कि आप कहाँ जाना चाहते हैं, और हम पारदर्शी, बंडल मूल्य निर्धारण के साथ व्यक्तिगत यात्रा कार्यक्रम बनाएंगे।",
    placeholder: "मैं कूर्ग जाना चाहता हूं",
    button: "यात्रा की योजना बनाएं",
  },
};

export default function CommandPalette({ onSubmit, language }: CommandPaletteProps) {
  const [prompt, setPrompt] = useState('');
  const t = translations[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onSubmit(prompt);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto text-center space-y-10"
    >
      <div className="space-y-4 px-4">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-tight"
        >
          {t.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          {t.subtitle}
        </motion.p>
      </div>
      
      <motion.form
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        onSubmit={handleSubmit}
        className="px-4"
      >
        <div className="relative max-w-3xl mx-auto bg-gradient-to-b from-card/80 to-card/40 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl overflow-hidden hover:border-border transition-all group">
          <div className="flex items-center">
            <Search className="absolute left-6 h-5 w-5 text-muted-foreground/60 pointer-events-none group-focus-within:text-muted-foreground transition-colors" />
            <input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={t.placeholder}
              className="flex-1 h-[4.5rem] pl-14 pr-4 text-base bg-transparent border-0 focus:outline-none focus:ring-0 text-foreground placeholder:text-muted-foreground/50"
              data-testid="input-trip-prompt"
            />
            <motion.div whileTap={{ scale: 0.96 }} className="pr-3">
              <Button
                type="submit"
                size="lg"
                className="h-[3.25rem] px-10 rounded-xl font-semibold shadow-lg"
                data-testid="button-submit-prompt"
              >
                {t.button}
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.form>
    </motion.div>
  );
}
