import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Cloud, MapPin, Hotel, Calendar, ArrowRight } from 'lucide-react';

interface ItineraryOption {
  id: string;
  title: string;
  rationale: string;
  priceInr: number;
  weatherFit: { score: number; notes: string };
  areaFit: { score: number };
  nights: number;
  legs: number;
  pois: number;
}

interface ItineraryOptionCardProps {
  option: ItineraryOption;
  onSelect: (id: string) => void;
  language: 'en' | 'hi';
}

const formatPrice = (price: number, lang: 'en' | 'hi') => {
  return lang === 'en' ? `₹${price.toLocaleString('en-IN')}` : `₹${price.toLocaleString('hi-IN')}`;
};

const getScoreColor = (score: number) => {
  if (score >= 80) return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
  if (score >= 60) return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400';
  return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
};

export default function ItineraryOptionCard({
  option,
  onSelect,
  language,
}: ItineraryOptionCardProps) {
  const t = {
    en: {
      selectPlan: 'Select Plan',
      nights: 'nights',
      legs: 'legs',
      pois: 'places',
      weather: 'Weather',
      area: 'Area Fit',
    },
    hi: {
      selectPlan: 'योजना चुनें',
      nights: 'रातें',
      legs: 'यात्रा',
      pois: 'स्थान',
      weather: 'मौसम',
      area: 'क्षेत्र फिट',
    },
  }[language];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <Card className="rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col border-border/30 bg-gradient-to-br from-card/90 to-card/50 backdrop-blur-sm overflow-hidden group">
        <CardHeader className="space-y-5 pb-4">
          <div className="flex items-start justify-between gap-6">
            <h3 className="text-xl font-bold tracking-tight leading-tight">
              {option.title}
            </h3>
            <div className="flex flex-col items-end">
              <div className="font-mono text-3xl font-bold tabular-nums whitespace-nowrap bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                {formatPrice(option.priceInr, language)}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className={`${getScoreColor(option.weatherFit.score)} border-0 shadow-sm`}>
              <Cloud className="h-3 w-3 mr-1.5" />
              {t.weather} {option.weatherFit.score}
            </Badge>
            <Badge variant="outline" className={`${getScoreColor(option.areaFit.score)} border-0 shadow-sm`}>
              <MapPin className="h-3 w-3 mr-1.5" />
              {t.area} {option.areaFit.score}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="flex-1 space-y-6">
          <p className="text-sm text-muted-foreground max-w-prose leading-relaxed">
            {option.rationale}
          </p>
          <div className="flex items-center justify-between pt-2 border-t border-border/50">
            <div className="flex items-center gap-2 text-sm">
              <Hotel className="h-4 w-4 text-muted-foreground/70" />
              <span className="font-medium text-foreground">
                {option.nights} {t.nights}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <ArrowRight className="h-4 w-4 text-muted-foreground/70" />
              <span className="font-medium text-foreground">
                {option.legs} {t.legs}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground/70" />
              <span className="font-medium text-foreground">
                {option.pois} {t.pois}
              </span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="pt-4">
          <motion.div whileTap={{ scale: 0.96 }} className="w-full">
            <Button
              onClick={() => onSelect(option.id)}
              className="w-full h-12 text-base font-semibold shadow-lg group-hover:shadow-xl transition-all"
              data-testid={`button-select-${option.id}`}
            >
              {t.selectPlan}
            </Button>
          </motion.div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
