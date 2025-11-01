import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface LineItem {
  label: string;
  amountInr: number;
}

interface PriceBreakdownDrawerProps {
  open: boolean;
  onClose: () => void;
  lineItems: LineItem[];
  totalInr: number;
  language: 'en' | 'hi';
}

const formatPrice = (price: number, lang: 'en' | 'hi') => {
  return lang === 'en' ? `₹${price.toLocaleString('en-IN')}` : `₹${price.toLocaleString('hi-IN')}`;
};

export default function PriceBreakdownDrawer({
  open,
  onClose,
  lineItems,
  totalInr,
  language,
}: PriceBreakdownDrawerProps) {
  const t = {
    en: {
      title: 'Price Breakdown',
      description: 'Detailed cost breakdown for your itinerary',
      total: 'Total',
      continue: 'Continue on Partner Site',
      close: 'Close',
    },
    hi: {
      title: 'मूल्य विवरण',
      description: 'आपकी यात्रा योजना के लिए विस्तृत लागत',
      total: 'कुल',
      continue: 'पार्टनर साइट पर जारी रखें',
      close: 'बंद करें',
    },
  }[language];

  return (
    <Drawer open={open} onOpenChange={onClose}>
      <DrawerContent className="w-full md:w-96 md:ml-auto md:h-screen md:rounded-l-2xl">
        <DrawerHeader className="pb-4 border-b">
          <DrawerTitle className="text-xl font-semibold">{t.title}</DrawerTitle>
          <DrawerDescription>{t.description}</DrawerDescription>
        </DrawerHeader>
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-0">
            {lineItems.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="flex justify-between items-center py-3 border-b border-dashed"
              >
                <span className="text-sm font-medium">{item.label}</span>
                <span className="font-mono text-sm font-semibold tabular-nums">
                  {formatPrice(item.amountInr, language)}
                </span>
              </motion.div>
            ))}
          </div>
          <Separator className="my-4" />
          <div className="flex justify-between items-center pt-4">
            <span className="text-base font-bold">{t.total}</span>
            <span className="font-mono text-2xl font-bold tabular-nums">
              {formatPrice(totalInr, language)}
            </span>
          </div>
        </div>
        <DrawerFooter className="border-t p-6">
          <Button className="h-12 w-full gap-2" data-testid="button-continue-partner">
            {t.continue}
            <ExternalLink className="h-4 w-4" />
          </Button>
          <DrawerClose asChild>
            <Button variant="outline" className="h-12 w-full" data-testid="button-close-drawer">
              {t.close}
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
