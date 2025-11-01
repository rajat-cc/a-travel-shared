import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { IntentCaptureSearch, type TripIntent } from '@/components/IntentCaptureSearch';
import { FollowUpDialog } from '@/components/FollowUpDialog';
import { ItineraryCard } from '@/components/ItineraryCard';
import { PriceBreakdownDrawer } from '@/components/PriceBreakdownDrawer';
import { TripFlowMap } from '@/components/TripFlowMap';
import { InvestorValueSheet } from '@/components/InvestorValueSheet';
import { LanguageToggle } from '@/components/LanguageToggle';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTranslations, type Language } from '@/lib/i18n';
import { apiRequest } from '@/lib/queryClient';
import type { Node, Edge } from 'reactflow';

type SearchState = 'idle' | 'loading' | 'success' | 'error' | 'empty';

export default function Home() {
  const [lang, setLang] = useState<Language>('en');
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [searchState, setSearchState] = useState<SearchState>('idle');
  const [selectedItinerary, setSelectedItinerary] = useState<string | null>(null);
  const [showPriceDrawer, setShowPriceDrawer] = useState(false);
  const [searchIntent, setSearchIntent] = useState<TripIntent | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const t = useTranslations(lang);

  // TanStack Query mutation for travel recommendations
  const recommendationMutation = useMutation({
    mutationFn: async (intent: TripIntent) => {
      const response = await apiRequest('POST', '/api/travel/recommend', intent);
      return response.json();
    },
    onMutate: () => {
      setSearchState('loading');
      setErrorMessage('');
    },
    onSuccess: (data) => {
      console.log('Travel recommendation received:', data);
      setSearchState('success');
    },
    onError: (error: any) => {
      console.error('Recommendation error:', error);
      setSearchState('error');
      setErrorMessage(lang === 'en' 
        ? 'Unable to find itineraries. Please try again.'
        : 'यात्रा कार्यक्रम नहीं मिल सका। कृपया पुन: प्रयास करें।'
      );
    },
  });

  const handleIntentSubmit = (intent: TripIntent) => {
    console.log('Intent captured:', intent);
    setSearchIntent(intent);
    recommendationMutation.mutate(intent);
  };

  // Keyboard shortcuts for accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Escape to reset search
      if (e.key === 'Escape' && searchState !== 'idle') {
        setSearchState('idle');
        setSearchIntent(null);
        setErrorMessage('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchState]);

  const handleFollowUpSubmit = (answers: Record<string, string>) => {
    console.log('Follow-up answers:', answers);
    setShowFollowUp(false);
    setSearchState('loading');
    
    setTimeout(() => {
      setSearchState('success');
    }, 1500);
  };
  
  const handleRetry = () => {
    if (searchIntent) {
      handleIntentSubmit(searchIntent);
    }
  };

  const mockQuestions = [
    { id: 'budget', label: lang === 'en' ? 'What is your budget (INR)?' : 'आपका बजट क्या है (INR)?', type: 'number' as const },
    { id: 'adults', label: lang === 'en' ? 'Number of adults' : 'वयस्कों की संख्या', type: 'number' as const },
    { id: 'transport', label: lang === 'en' ? 'Preferred transport' : 'पसंदीदा परिवहन', type: 'select' as const, options: lang === 'en' ? ['Flight', 'Train', 'Bus'] : ['विमान', 'रेल', 'बस'] },
    { id: 'hotel', label: lang === 'en' ? 'Hotel preference' : 'होटल वरीयता', type: 'select' as const, options: lang === 'en' ? ['Budget', 'Mid-range', 'Premium'] : ['बजट', 'मध्य-श्रेणी', 'प्रीमियम'] },
  ];

  const mockItineraries = [
    {
      id: 'frugal',
      title: t.frugal,
      rationale: lang === 'en' 
        ? 'Budget-friendly option with essential experiences and comfortable transport.'
        : 'आवश्यक अनुभवों और आरामदायक परिवहन के साथ बजट-अनुकूल विकल्प।',
      weatherScore: 85,
      areaScore: 78,
      nights: 3,
      legs: 2,
      pois: 8,
      priceInr: 25000,
    },
    {
      id: 'balanced',
      title: t.balanced,
      rationale: lang === 'en'
        ? 'Perfect mix of comfort and experiences with mid-range accommodations.'
        : 'मध्य-श्रेणी आवास के साथ आराम और अनुभवों का सही मिश्रण।',
      weatherScore: 90,
      areaScore: 88,
      nights: 4,
      legs: 2,
      pois: 10,
      priceInr: 42000,
    },
    {
      id: 'comfort',
      title: t.comfort,
      rationale: lang === 'en'
        ? 'Luxury experience with top-tier hotels and exclusive access to attractions.'
        : 'शीर्ष-स्तरीय होटल और आकर्षणों तक विशेष पहुंच के साथ लक्ज़री अनुभव।',
      weatherScore: 92,
      areaScore: 95,
      nights: 5,
      legs: 3,
      pois: 12,
      priceInr: 68000,
    },
  ];

  const mockLineItems: Record<string, any[]> = {
    frugal: [
      { label: lang === 'en' ? 'Round-trip Flights (Chandigarh - Coorg)' : 'राउंड-ट्रिप उड़ानें', amountInr: 12500 },
      { label: lang === 'en' ? 'Hotel Stay (3 nights) - Budget' : 'होटल (3 रातें) - बजट', amountInr: 9000 },
      { label: lang === 'en' ? 'Local Transport & Activities' : 'स्थानीय परिवहन और गतिविधियाँ', amountInr: 2500 },
      { label: lang === 'en' ? 'Buffer (5%)' : 'बफर (5%)', amountInr: 1000 },
    ],
    balanced: [
      { label: lang === 'en' ? 'Round-trip Flights (Chandigarh - Coorg)' : 'राउंड-ट्रिप उड़ानें', amountInr: 18500 },
      { label: lang === 'en' ? 'Hotel Stay (4 nights) - Mid-range' : 'होटल (4 रातें) - मध्य-श्रेणी', amountInr: 16000 },
      { label: lang === 'en' ? 'Local Transport & Activities' : 'स्थानीय परिवहन और गतिविधियाँ', amountInr: 5500 },
      { label: lang === 'en' ? 'Meals & Miscellaneous' : 'भोजन और विविध', amountInr: 4000 },
      { label: lang === 'en' ? 'Buffer (5%)' : 'बफर (5%)', amountInr: 2000 },
    ],
    comfort: [
      { label: lang === 'en' ? 'Round-trip Flights (Chandigarh - Coorg)' : 'राउंड-ट्रिप उड़ानें', amountInr: 28000 },
      { label: lang === 'en' ? 'Hotel Stay (5 nights) - Premium' : 'होटल (5 रातें) - प्रीमियम', amountInr: 30000 },
      { label: lang === 'en' ? 'Private Transport & Guided Tours' : 'निजी परिवहन और गाइडेड टूर', amountInr: 8000 },
      { label: lang === 'en' ? 'Premium Experiences' : 'प्रीमियम अनुभव', amountInr: 5000 },
      { label: lang === 'en' ? 'Buffer (5%)' : 'बफर (5%)', amountInr: 3400 },
    ],
  };

  const mockNodes: Node[] = [
    {
      id: 'chandigarh',
      type: 'cityGroup',
      position: { x: 50, y: 100 },
      data: { 
        label: lang === 'en' ? 'Chandigarh' : 'चंडीगढ़', 
        type: lang === 'en' ? 'Origin' : 'प्रारंभ',
        description: lang === 'en' ? 'Starting point' : 'शुरुआती बिंदु'
      },
      style: { zIndex: 1, width: 400 },
    },
    {
      id: 'coorg',
      type: 'cityGroup',
      position: { x: 600, y: 80 },
      data: { 
        label: lang === 'en' ? 'Coorg' : 'कूर्ग', 
        type: lang === 'en' ? 'Destination' : 'गंतव्य',
        description: lang === 'en' ? '4 nights, 3 days' : '4 रातें, 3 दिन'
      },
      style: { zIndex: 1, width: 580 },
    },
    {
      id: 'hotel-coorg',
      type: 'hotel',
      position: { x: 24, y: 120 },
      data: { 
        label: lang === 'en' ? 'Coorg Valley Resort' : 'कूर्ग वैली रिसॉर्ट', 
        tier: lang === 'en' ? 'Mid-range' : 'मध्य-श्रेणी' 
      },
      parentNode: 'coorg',
      extent: 'parent' as const,
      draggable: true,
      style: { zIndex: 10 },
    },
    {
      id: 'poi-abbey',
      type: 'poi',
      position: { x: 280, y: 120 },
      data: { 
        label: lang === 'en' ? 'Abbey Falls' : 'एबी फॉल्स', 
        duration: 90 
      },
      parentNode: 'coorg',
      extent: 'parent' as const,
      draggable: true,
      style: { zIndex: 10 },
    },
    {
      id: 'poi-raja',
      type: 'poi',
      position: { x: 280, y: 180 },
      data: { 
        label: lang === 'en' ? 'Raja Seat' : 'राजा सीट', 
        duration: 60 
      },
      parentNode: 'coorg',
      extent: 'parent' as const,
      draggable: true,
      style: { zIndex: 10 },
    },
    {
      id: 'poi-coffee',
      type: 'poi',
      position: { x: 280, y: 240 },
      data: { 
        label: lang === 'en' ? 'Coffee Plantation' : 'कॉफी बागान', 
        duration: 120 
      },
      parentNode: 'coorg',
      extent: 'parent' as const,
      draggable: true,
      style: { zIndex: 10 },
    },
  ];

  const mockEdges: Edge[] = [
    { 
      id: 'e-chandigarh-coorg', 
      source: 'chandigarh', 
      target: 'coorg',
      sourceHandle: 'right',
      targetHandle: 'left',
      animated: true,
      label: lang === 'en' ? 'Flight • 2h 15m' : 'विमान • 2घ 15मि',
      labelStyle: { 
        fill: 'hsl(var(--foreground))', 
        fontSize: 12, 
        fontWeight: 600,
      },
      labelBgStyle: { 
        fill: 'hsl(var(--card))', 
        stroke: 'hsl(var(--border))',
        strokeWidth: 1,
      },
      labelBgPadding: [8, 6] as [number, number],
      labelBgBorderRadius: 8,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight" data-testid="text-app-title">
              {t.title}
            </h1>
            <p className="text-sm text-muted-foreground" data-testid="text-app-subtitle">
              {t.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <LanguageToggle onChange={(newLang) => setLang(newLang)} />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <InvestorValueSheet />

      <main className="container mx-auto px-4 py-6 space-y-8">
        <section className="space-y-4" data-testid="section-prompt">
          <div className="text-center space-y-2">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight" data-testid="text-hero-title">
              {lang === 'en' ? 'Plan Your Perfect Trip' : 'अपनी सही यात्रा की योजना बनाएं'}
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto" data-testid="text-hero-description">
              {lang === 'en' 
                ? 'Tell us where you want to go, and we\'ll create personalized itineraries with transparent, bundled pricing.'
                : 'हमें बताएं आप कहाँ जाना चाहते हैं, और हम पारदर्शी, बंडल मूल्य के साथ व्यक्तिगत यात्रा कार्यक्रम बनाएंगे।'}
            </p>
          </div>
          
          <IntentCaptureSearch
            onSubmit={handleIntentSubmit}
            isLoading={searchState === 'loading'}
            lang={lang}
          />
        </section>

        {/* Loading State with aria-live for screen readers */}
        {searchState === 'loading' && (
          <section className="space-y-4 text-center" data-testid="section-loading" role="status" aria-live="polite">
            <div className="flex flex-col items-center gap-4 py-12">
              <Loader2 className="w-12 h-12 text-primary animate-spin" aria-hidden="true" />
              <div>
                <h3 className="text-xl font-semibold">
                  {lang === 'en' ? 'Finding perfect trips for you...' : 'आपके लिए सही यात्राएं ढूंढ रहे हैं...'}
                </h3>
                <p className="text-sm text-muted-foreground mt-2">
                  {lang === 'en' 
                    ? 'Analyzing destinations, weather, and pricing' 
                    : 'गंतव्य, मौसम और मूल्य का विश्लेषण कर रहे हैं'}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Error State with aria-live for screen readers */}
        {searchState === 'error' && (
          <section className="space-y-4" data-testid="section-error" role="alert" aria-live="assertive">
            <Card className="max-w-2xl mx-auto p-8 text-center border-destructive/50">
              <div className="flex flex-col items-center gap-4">
                <div className="p-3 bg-destructive/10 rounded-full" aria-hidden="true">
                  <svg className="w-8 h-8 text-destructive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-destructive">
                    {lang === 'en' ? 'Search Failed' : 'खोज विफल रही'}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    {errorMessage}
                  </p>
                </div>
                <Button onClick={handleRetry} data-testid="button-retry">
                  {lang === 'en' ? 'Try Again' : 'पुन: प्रयास करें'}
                </Button>
              </div>
            </Card>
          </section>
        )}

        {searchState === 'success' && (
          <>
            <section className="space-y-4" data-testid="section-itineraries">
              <div className="text-center">
                <h2 className="text-2xl font-semibold tracking-tight" data-testid="text-options-title">
                  {lang === 'en' ? 'Your Itinerary Options' : 'आपके यात्रा कार्यक्रम विकल्प'}
                </h2>
              </div>

              <Tabs defaultValue="balanced" className="w-full">
                <TabsList className="grid w-full max-w-md mx-auto grid-cols-3" data-testid="tabs-itineraries">
                  <TabsTrigger value="frugal" data-testid="tab-frugal">{lang === 'en' ? 'Frugal' : 'किफायती'}</TabsTrigger>
                  <TabsTrigger value="balanced" data-testid="tab-balanced">{lang === 'en' ? 'Balanced' : 'संतुलित'}</TabsTrigger>
                  <TabsTrigger value="comfort" data-testid="tab-comfort">{lang === 'en' ? 'Comfort' : 'आराम'}</TabsTrigger>
                </TabsList>
                {mockItineraries.map((itinerary) => (
                  <TabsContent key={itinerary.id} value={itinerary.id} className="mt-4">
                    <div className="max-w-2xl mx-auto">
                      <ItineraryCard
                        {...itinerary}
                        onSelect={(id) => {
                          setSelectedItinerary(id);
                          setShowPriceDrawer(true);
                        }}
                      />
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </section>

            <section className="space-y-4" data-testid="section-map">
              <div className="text-center">
                <h2 className="text-2xl font-semibold tracking-tight" data-testid="text-map-title">
                  {lang === 'en' ? 'Interactive Itinerary Map' : 'इंटरैक्टिव यात्रा कार्यक्रम मानचित्र'}
                </h2>
                <p className="text-sm text-muted-foreground mt-1" data-testid="text-map-description">
                  {lang === 'en' 
                    ? 'Drag POIs within cities, right-click for options, visualize your journey'
                    : 'शहरों के भीतर POI खींचें, विकल्पों के लिए राइट-क्लिक करें, अपनी यात्रा देखें'}
                </p>
              </div>
              
              <TripFlowMap
                initialNodes={mockNodes}
                initialEdges={mockEdges}
                onNodeRemove={(id) => console.log('Remove node:', id)}
                onHotelTierChange={(id, tier) => console.log('Change tier:', id, tier)}
                onHotelChange={(id, hotel) => console.log('Change hotel:', id, hotel)}
                onAddStop={(source, target) => console.log('Add stop between:', source, target)}
                lang={lang}
              />
            </section>
          </>
        )}
      </main>

      <FollowUpDialog
        open={showFollowUp}
        onOpenChange={setShowFollowUp}
        questions={mockQuestions}
        onSubmit={handleFollowUpSubmit}
      />

      {selectedItinerary && (
        <PriceBreakdownDrawer
          open={showPriceDrawer}
          onOpenChange={setShowPriceDrawer}
          lineItems={mockLineItems[selectedItinerary] || []}
          totalInr={mockItineraries.find(i => i.id === selectedItinerary)?.priceInr || 0}
          title={`${mockItineraries.find(i => i.id === selectedItinerary)?.title} - ${t.priceBreakdown}`}
        />
      )}
    </div>
  );
}
