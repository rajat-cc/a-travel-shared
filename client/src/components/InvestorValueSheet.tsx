import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { TrendingDown, Zap, Users, Clock, Info } from 'lucide-react';
import { motion } from 'framer-motion';

interface InvestorValueSheetProps {
  language: 'en' | 'hi';
}

interface InvestorValueSheetPropsExtended extends InvestorValueSheetProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function InvestorValueSheet({ language, open, onOpenChange }: InvestorValueSheetPropsExtended) {
  const t = {
    en: {
      trigger: 'Value Props',
      title: 'Why TripWeave Drives Conversion',
      description: 'Key metrics showing how the SDK reduces friction',
      kpis: 'Demo Metrics',
      stepsReduced: 'Steps Reduced',
      stepsValue: '12 → 3',
      timeToViable: 'Time to Viable Plan',
      timeValue: '45min → 3min',
      editCount: 'Avg. Edits',
      editValue: '8 → 2',
      userSatisfaction: 'User Satisfaction',
      satisfactionValue: '+40%',
      funnelTitle: 'Conversion Funnel Improvement',
      before: 'Before',
      after: 'After',
      disclaimer: 'Demo metrics are simulated for investor presentation purposes',
    },
    hi: {
      trigger: 'मूल्य प्रस्ताव',
      title: 'TripWeave रूपांतरण क्यों बढ़ाता है',
      description: 'प्रमुख मेट्रिक्स दिखा रहे हैं कि SDK घर्षण कैसे कम करता है',
      kpis: 'डेमो मेट्रिक्स',
      stepsReduced: 'कदम कम किए गए',
      stepsValue: '12 → 3',
      timeToViable: 'व्यवहार्य योजना का समय',
      timeValue: '45मि → 3मि',
      editCount: 'औसत संपादन',
      editValue: '8 → 2',
      userSatisfaction: 'उपयोगकर्ता संतुष्टि',
      satisfactionValue: '+40%',
      funnelTitle: 'रूपांतरण फ़नल सुधार',
      before: 'पहले',
      after: 'बाद में',
      disclaimer: 'डेमो मेट्रिक्स निवेशक प्रस्तुति के उद्देश्यों के लिए सिमुलेटेड हैं',
    },
  }[language];

  const kpis = [
    { label: t.stepsReduced, value: t.stepsValue, icon: TrendingDown, color: 'text-green-600' },
    { label: t.timeToViable, value: t.timeValue, icon: Clock, color: 'text-blue-600' },
    { label: t.editCount, value: t.editValue, icon: Zap, color: 'text-purple-600' },
    { label: t.userSatisfaction, value: t.satisfactionValue, icon: Users, color: 'text-amber-600' },
  ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full md:w-[400px] overflow-y-auto">
        <SheetHeader className="pb-4">
          <SheetTitle className="text-xl font-bold">{t.title}</SheetTitle>
          <SheetDescription>{t.description}</SheetDescription>
        </SheetHeader>
        <div className="space-y-6 py-4">
          <div>
            <h3 className="text-sm font-bold mb-4 uppercase tracking-wide">{t.kpis}</h3>
            <div className="grid grid-cols-2 gap-4">
              {kpis.map((kpi, idx) => (
                <motion.div
                  key={kpi.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="rounded-lg border p-4 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
                    <span className="text-xs uppercase tracking-wide text-muted-foreground">
                      {kpi.label}
                    </span>
                  </div>
                  <div className="font-mono text-3xl font-bold tabular-nums">{kpi.value}</div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold mb-4 uppercase tracking-wide">{t.funnelTitle}</h3>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">{t.before}</span>
                  <span className="text-sm font-mono font-semibold">18%</span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-red-500 w-[18%]"></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">{t.after}</span>
                  <Badge variant="outline" className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                    <TrendingDown className="h-3 w-3 mr-1" />
                    <span className="font-mono font-semibold">42%</span>
                  </Badge>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-[42%]"></div>
                </div>
              </div>
            </div>
          </div>

          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription className="text-xs">{t.disclaimer}</AlertDescription>
          </Alert>
        </div>
      </SheetContent>
    </Sheet>
  );
}
