import { Card } from '@/components/ui/card';
import { IndianRupee, Hotel, Plane, MapPin, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PricingLineItem {
  label: string;
  amount: number;
  icon?: React.ReactNode;
  highlighted?: boolean;
}

interface DynamicPricingPanelProps {
  hotelTier: string;
  hotelPricePerNight: number;
  numberOfNights: number;
  numberOfPOIs: number;
  flightCost: number;
  customPlacesTotalCost?: number;
  numberOfCustomPlaces?: number;
  lang?: 'en' | 'hi';
}

export function DynamicPricingPanel({
  hotelTier,
  hotelPricePerNight,
  numberOfNights,
  numberOfPOIs,
  flightCost,
  customPlacesTotalCost = 0,
  numberOfCustomPlaces = 0,
  lang = 'en',
}: DynamicPricingPanelProps) {
  const hotelTotal = hotelPricePerNight * numberOfNights;
  const activitiesCost = numberOfPOIs * 500;
  const transportCost = numberOfPOIs * 300;
  const mealsCost = numberOfNights * 1000;
  const subtotal = hotelTotal + activitiesCost + transportCost + mealsCost + flightCost + customPlacesTotalCost;
  const buffer = Math.round(subtotal * 0.05);
  const total = subtotal + buffer;

  const lineItems: PricingLineItem[] = [
    {
      label: lang === 'en' ? 'Round-trip Flights' : 'राउंड-ट्रिप उड़ानें',
      amount: flightCost,
      icon: <Plane className="w-4 h-4" />,
    },
    {
      label: lang === 'en' ? `Hotel (${numberOfNights} nights) - ${hotelTier}` : `होटल (${numberOfNights} रातें) - ${hotelTier}`,
      amount: hotelTotal,
      icon: <Hotel className="w-4 h-4" />,
      highlighted: true,
    },
    {
      label: lang === 'en' ? `Activities (${numberOfPOIs} places)` : `गतिविधियाँ (${numberOfPOIs} स्थान)`,
      amount: activitiesCost,
      icon: <MapPin className="w-4 h-4" />,
      highlighted: true,
    },
    ...(numberOfCustomPlaces > 0 ? [{
      label: lang === 'en' ? `Custom Places (${numberOfCustomPlaces})` : `कस्टम स्थान (${numberOfCustomPlaces})`,
      amount: customPlacesTotalCost,
      icon: <MapPin className="w-4 h-4" />,
      highlighted: true,
    }] : []),
    {
      label: lang === 'en' ? 'Local Transport' : 'स्थानीय परिवहन',
      amount: transportCost,
    },
    {
      label: lang === 'en' ? 'Meals & Miscellaneous' : 'भोजन और विविध',
      amount: mealsCost,
    },
    {
      label: lang === 'en' ? 'Buffer (5%)' : 'बफर (5%)',
      amount: buffer,
    },
  ];

  return (
    <Card className="sticky top-4 p-6 shadow-2xl border-2 border-primary/20 bg-gradient-to-br from-card to-card/80 backdrop-blur-sm" data-testid="card-pricing-panel">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-primary/20 rounded-lg">
            <IndianRupee className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-lg" data-testid="text-pricing-title">
              {lang === 'en' ? 'Live Pricing' : 'लाइव मूल्य निर्धारण'}
            </h3>
            <p className="text-xs text-muted-foreground">
              {lang === 'en' ? 'Updates as you edit' : 'संपादन के साथ अपडेट'}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {lineItems.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
                className={`flex items-center justify-between py-2 px-3 rounded-lg transition-colors ${
                  item.highlighted ? 'bg-primary/10' : ''
                }`}
                data-testid={`pricing-item-${index}`}
              >
                <div className="flex items-center gap-2">
                  {item.icon && <span className="text-primary">{item.icon}</span>}
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                <motion.span
                  key={item.amount}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="text-sm font-semibold"
                  data-testid={`pricing-amount-${index}`}
                >
                  ₹{item.amount.toLocaleString('en-IN')}
                </motion.span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="border-t-2 border-primary/20 pt-4 mt-4">
          <div className="flex items-center justify-between">
            <span className="text-base font-bold" data-testid="text-total-label">
              {lang === 'en' ? 'Total Cost' : 'कुल लागत'}
            </span>
            <motion.span
              key={total}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, type: 'spring' }}
              className="text-2xl font-bold text-primary"
              data-testid="text-total-amount"
            >
              ₹{total.toLocaleString('en-IN')}
            </motion.span>
          </div>
        </div>

        <div className="flex items-start gap-2 p-3 bg-primary/5 rounded-lg border border-primary/20">
          <AlertCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            {lang === 'en' 
              ? 'Change hotels or add/remove places to see instant price updates' 
              : 'तत्काल मूल्य अपडेट देखने के लिए होटल बदलें या स्थान जोड़ें/हटाएं'}
          </p>
        </div>
      </div>
    </Card>
  );
}
