import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import CommandPalette from '@/components/CommandPalette';
import ChatInterface from '@/components/ChatInterface';
import ProcessingRoadmap from '@/components/ProcessingRoadmap';
import ItineraryOptionCard from '@/components/ItineraryOptionCard';
import PriceBreakdownDrawer from '@/components/PriceBreakdownDrawer';
import TripMap from '@/components/TripMap';
import InsertStopDialog from '@/components/InsertStopDialog';
import InvestorValueSheet from '@/components/InvestorValueSheet';
import DisclaimerBanner from '@/components/DisclaimerBanner';
import { motion } from 'framer-motion';
import { ChevronRight, Settings } from 'lucide-react';

//todo: remove mock functionality
const mockOptions = [
  {
    id: 'frugal',
    title: 'Budget Wanderer',
    rationale: 'Maximize experiences while minimizing costs. Stay in clean budget hotels, use public transport, and discover local gems. Perfect for adventurous travelers who prioritize experiences over luxury.',
    priceInr: 18500,
    weatherFit: { score: 82, notes: 'Light rain possible, carry umbrella' },
    areaFit: { score: 88 },
    nights: 3,
    legs: 2,
    pois: 10,
  },
  {
    id: 'balanced',
    title: 'Balanced Explorer',
    rationale: 'Perfect blend of comfort and value. Stay in mid-tier hotels with good locations, visit 8-10 attractions, and enjoy local experiences without breaking the bank. Ideal for most travelers.',
    priceInr: 28500,
    weatherFit: { score: 85, notes: 'Pleasant weather expected' },
    areaFit: { score: 92 },
    nights: 3,
    legs: 2,
    pois: 9,
  },
  {
    id: 'comfort',
    title: 'Premium Traveler',
    rationale: 'Indulge in comfort and convenience. Premium hotels with spa facilities, private transport, curated experiences, and personalized service. Best for those who value comfort and time.',
    priceInr: 45500,
    weatherFit: { score: 90, notes: 'Clear skies forecasted' },
    areaFit: { score: 95 },
    nights: 3,
    legs: 2,
    pois: 8,
  },
];

const mockLineItems = [
  { label: 'Intercity Transport (Flight)', amountInr: 15675 },
  { label: 'Lodging (3 nights, Mid-tier)', amountInr: 8550 },
  { label: 'Intra-city & Tickets', amountInr: 2850 },
  { label: 'Buffer & Contingency', amountInr: 1425 },
];

type FlowStep = 'prompt' | 'chat' | 'processing' | 'options' | 'map';

export default function Home() {
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [step, setStep] = useState<FlowStep>('prompt');
  const [userPrompt, setUserPrompt] = useState('');
  const [showPriceDrawer, setShowPriceDrawer] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showInsertStop, setShowInsertStop] = useState(false);
  const [showValueSheet, setShowValueSheet] = useState(false);

  // Enable dark mode by default
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const t = {
    en: {
      title: 'TripWeave AI Travel Planner',
      subtitle: 'Single bundled pricing. Zero cognitive load.',
      whyMatters: 'Why This Matters',
      optionsTabs: {
        frugal: 'Frugal',
        balanced: 'Balanced',
        comfort: 'Comfort',
      },
      mapTitle: 'Interactive Itinerary Map',
      mapSubtitle: 'Drag nodes, insert stops, and edit your plan',
    },
    hi: {
      title: 'TripWeave AI ट्रैवल प्लानर',
      subtitle: 'एकल बंडल मूल्य निर्धारण। शून्य संज्ञानात्मक भार।',
      whyMatters: 'यह क्यों मायने रखता है',
      optionsTabs: {
        frugal: 'किफ़ायती',
        balanced: 'संतुलित',
        comfort: 'आरामदायक',
      },
      mapTitle: 'इंटरएक्टिव यात्रा मानचित्र',
      mapSubtitle: 'नोड्स खींचें, पड़ाव जोड़ें, और अपनी योजना संपादित करें',
    },
  }[language];

  const handlePromptSubmit = (prompt: string) => {
    console.log('Prompt submitted:', prompt);
    setUserPrompt(prompt);
    setStep('chat');
  };

  const handleChatComplete = (answers: Record<string, string>) => {
    console.log('Chat answers:', answers);
    setStep('processing');
  };

  const handleProcessingComplete = () => {
    console.log('Processing complete');
    setStep('options');
  };

  const handleProcessingCancel = () => {
    console.log('Processing cancelled');
    setStep('prompt');
    setUserPrompt('');
  };

  const handleSelectOption = (id: string) => {
    console.log('Option selected:', id);
    setSelectedOption(id);
    setStep('map');
  };

  const handleInsertStop = (city: string) => {
    console.log('Inserting stop:', city);
    setShowInsertStop(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/30 backdrop-blur-xl bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold tracking-tight">{t.title}</h1>
            <p className="text-xs text-muted-foreground/80 mt-0.5">{t.subtitle}</p>
          </div>
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3 text-sm bg-muted/30 rounded-full px-4 py-2">
              <span className={`transition-all ${language === 'en' ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>EN</span>
              <Switch
                checked={language === 'hi'}
                onCheckedChange={(checked) => setLanguage(checked ? 'hi' : 'en')}
                data-testid="switch-language"
              />
              <span className={`transition-all ${language === 'hi' ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>HI</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-full hover:bg-muted/50"
              data-testid="button-settings"
            >
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Why This Matters Button */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 120, damping: 15 }}
        className="fixed left-0 top-28 z-40"
      >
        <Button
          onClick={() => setShowValueSheet(true)}
          className="rounded-l-none rounded-r-2xl pl-6 pr-5 py-6 gap-2.5 shadow-xl hover:shadow-2xl transition-all backdrop-blur-sm bg-primary/95 hover:bg-primary"
          data-testid="button-why-matters"
        >
          <span className="font-bold text-sm tracking-wide">{t.whyMatters}</span>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </motion.div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6">
        {/* Section 1: Hero with Command Palette */}
        {step === 'prompt' && (
          <section className="py-20 md:py-32">
            <CommandPalette onSubmit={handlePromptSubmit} language={language} />
          </section>
        )}

        {/* Section 2: Chat Interface */}
        {step === 'chat' && (
          <section className="py-12">
            <ChatInterface
              initialPrompt={userPrompt}
              onComplete={handleChatComplete}
              language={language}
            />
          </section>
        )}

        {/* Section 3: Processing Roadmap */}
        {step === 'processing' && (
          <section className="py-20">
            <ProcessingRoadmap
              onComplete={handleProcessingComplete}
              onCancel={handleProcessingCancel}
              language={language}
            />
          </section>
        )}

        {/* Section 4: Options */}
        {step === 'options' && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-16 space-y-10"
          >
            <Tabs defaultValue="balanced" className="w-full">
              <TabsList className="grid w-full grid-cols-3 max-w-lg mx-auto h-14 p-1.5 bg-muted/50 backdrop-blur-sm rounded-2xl">
                <TabsTrigger value="frugal" data-testid="tab-frugal" className="rounded-xl font-semibold text-sm data-[state=active]:shadow-lg">
                  {t.optionsTabs.frugal}
                </TabsTrigger>
                <TabsTrigger value="balanced" data-testid="tab-balanced" className="rounded-xl font-semibold text-sm data-[state=active]:shadow-lg">
                  {t.optionsTabs.balanced}
                </TabsTrigger>
                <TabsTrigger value="comfort" data-testid="tab-comfort" className="rounded-xl font-semibold text-sm data-[state=active]:shadow-lg">
                  {t.optionsTabs.comfort}
                </TabsTrigger>
              </TabsList>
              <div className="mt-12">
                {mockOptions.map((option) => (
                  <TabsContent key={option.id} value={option.id} className="mt-0">
                    <div className="max-w-3xl mx-auto">
                      <ItineraryOptionCard
                        option={option}
                        onSelect={handleSelectOption}
                        language={language}
                      />
                    </div>
                  </TabsContent>
                ))}
              </div>
            </Tabs>
          </motion.section>
        )}

        {/* Section 5: Map */}
        {step === 'map' && selectedOption && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="py-12 space-y-6"
          >
            <div>
              <h2 className="text-2xl font-semibold tracking-tight mb-2">{t.mapTitle}</h2>
              <p className="text-sm text-muted-foreground">{t.mapSubtitle}</p>
            </div>
            <TripMap
              onInsertStop={() => setShowInsertStop(true)}
              onRemovePoi={(id) => console.log('Remove POI:', id)}
              onChangeHotelTier={(id) => console.log('Change hotel:', id)}
            />
          </motion.section>
        )}
      </main>

      {/* Dialogs and Drawers */}
      <PriceBreakdownDrawer
        open={showPriceDrawer}
        onClose={() => setShowPriceDrawer(false)}
        lineItems={mockLineItems}
        totalInr={28500}
        language={language}
      />

      <InsertStopDialog
        open={showInsertStop}
        onClose={() => setShowInsertStop(false)}
        onConfirm={handleInsertStop}
        availableCities={['Mysuru', 'Bangalore', 'Madikeri', 'Hassan']}
        language={language}
      />

      <DisclaimerBanner language={language} />

      <InvestorValueSheet
        language={language}
        open={showValueSheet}
        onOpenChange={setShowValueSheet}
      />
    </div>
  );
}
