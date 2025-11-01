import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Clock, Zap, ChevronRight, Target } from 'lucide-react';

export function InvestorValueSheet() {
  const [open, setOpen] = useState(false);

  const metrics = [
    {
      icon: Zap,
      label: 'Steps Reduced',
      baseline: '12-15 steps',
      ours: '3 steps',
      improvement: '-80%',
    },
    {
      icon: Clock,
      label: 'Time to First Plan',
      baseline: '45-60 min',
      ours: '< 2 min',
      improvement: '-96%',
    },
    {
      icon: Target,
      label: 'Plan Revisions',
      baseline: '4-6 edits',
      ours: '1-2 edits',
      improvement: '-67%',
    },
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="default"
          className="fixed top-4 right-4 z-50 rounded-l-2xl shadow-lg"
          data-testid="button-open-value-sheet"
        >
          <TrendingUp className="w-4 h-4 mr-2" />
          Why This Matters
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </SheetTrigger>
      <SheetContent className="w-80 overflow-y-auto" data-testid="sheet-investor-value">
        <SheetHeader className="p-6 pb-4">
          <SheetTitle className="text-xl" data-testid="text-sheet-title">Conversion Impact</SheetTitle>
          <SheetDescription data-testid="text-sheet-description">
            How we reduce friction and boost conversions
          </SheetDescription>
        </SheetHeader>

        <div className="p-6 space-y-4">
          {metrics.map((metric, idx) => (
            <Card key={idx} className="rounded-xl" data-testid={`card-metric-${idx}`}>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <metric.icon className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">{metric.label}</span>
                </div>
                
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="text-muted-foreground">Baseline</div>
                    <div className="font-mono font-semibold mt-1" data-testid={`text-baseline-${idx}`}>
                      {metric.baseline}
                    </div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">With SDK</div>
                    <div className="font-mono font-semibold mt-1 text-primary" data-testid={`text-ours-${idx}`}>
                      {metric.ours}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-border">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-bold text-green-600" data-testid={`text-improvement-${idx}`}>
                    {metric.improvement}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="rounded-xl bg-muted/50">
            <CardContent className="p-4">
              <h3 className="font-semibold text-sm mb-3">Before vs. After Funnel</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-24 text-xs text-muted-foreground">Discovery</div>
                  <div className="h-2 bg-destructive/20 rounded-full flex-1"></div>
                  <div className="h-2 bg-primary rounded-full flex-1"></div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-24 text-xs text-muted-foreground">Intent</div>
                  <div className="h-2 bg-destructive/40 rounded-full" style={{ width: '60%' }}></div>
                  <div className="h-2 bg-primary rounded-full flex-1"></div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-24 text-xs text-muted-foreground">Plan Ready</div>
                  <div className="h-2 bg-destructive/60 rounded-full" style={{ width: '30%' }}></div>
                  <div className="h-2 bg-primary rounded-full" style={{ width: '85%' }}></div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-24 text-xs text-muted-foreground">Booking</div>
                  <div className="h-2 bg-destructive rounded-full" style={{ width: '15%' }}></div>
                  <div className="h-2 bg-primary rounded-full" style={{ width: '70%' }}></div>
                </div>
              </div>
              <div className="flex gap-3 mt-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 bg-destructive/60 rounded-sm"></div>
                  <span className="text-muted-foreground">Baseline</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 bg-primary rounded-sm"></div>
                  <span className="text-muted-foreground">With TripWeave</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <p className="text-xs text-muted-foreground italic text-center pt-2" data-testid="text-demo-metrics">
            Demo metrics - Simulated data for investor presentation
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
