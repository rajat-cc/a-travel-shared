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
import { X, AlertCircle } from 'lucide-react';

interface LineItem {
  label: string;
  amountInr: number;
  meta?: Record<string, any>;
}

interface PriceBreakdownDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lineItems: LineItem[];
  totalInr: number;
  title?: string;
}

export function PriceBreakdownDrawer({
  open,
  onOpenChange,
  lineItems,
  totalInr,
  title = 'Price Breakdown',
}: PriceBreakdownDrawerProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="max-w-md mx-auto md:mx-0 md:ml-auto" data-testid="drawer-price-breakdown">
        <DrawerHeader className="sticky top-0 bg-background border-b border-border p-6 z-10">
          <div className="flex items-center justify-between">
            <div>
              <DrawerTitle className="text-lg" data-testid="text-drawer-title">{title}</DrawerTitle>
              <DrawerDescription data-testid="text-drawer-description">
                Detailed cost breakdown
              </DrawerDescription>
            </div>
            <DrawerClose asChild>
              <Button variant="ghost" size="icon" data-testid="button-close-drawer">
                <X className="w-5 h-5" />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>

        <div className="overflow-y-auto p-6 space-y-3">
          {lineItems.map((item, idx) => (
            <div
              key={idx}
              className="flex justify-between items-start py-3 border-b border-border last:border-0"
              data-testid={`line-item-${idx}`}
            >
              <span className="text-sm text-foreground">{item.label}</span>
              <span className="text-base font-mono tabular-nums font-medium" data-testid={`amount-${idx}`}>
                ₹{item.amountInr.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>

        <div className="sticky bottom-0 bg-background border-t-2 border-border p-6 space-y-4">
          <div className="flex justify-between items-baseline">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-3xl font-bold font-mono tabular-nums" data-testid="text-total-price">
              ₹{totalInr.toLocaleString('en-IN')}
            </span>
          </div>
          
          <div className="flex items-start gap-2 p-3 rounded-lg bg-muted/50">
            <AlertCircle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <p className="text-xs text-muted-foreground italic leading-relaxed" data-testid="text-disclaimer">
              Prices simulated for demo. No live availability.
            </p>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
