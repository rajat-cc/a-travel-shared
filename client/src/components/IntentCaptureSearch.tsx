import { useState } from 'react';
import { Search, Loader2, Calendar, Users, Wallet, Sparkles, Luggage, Heart, Briefcase, ArrowRight, ChevronLeft, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';

interface IntentCaptureSearchProps {
  onSubmit: (intent: TripIntent) => void;
  isLoading?: boolean;
  placeholder?: string;
  lang?: 'en' | 'hi';
}

export interface TripIntent {
  origin: string;
  destination: string;
  startDate?: string;
  endDate?: string;
  tripType: 'solo' | 'couple' | 'family' | 'business';
  budgetBand: 'budget' | 'mid-range' | 'premium' | 'luxury';
  travelers: number;
  dateFlexibility: 'fixed' | 'flexible';
}

const tripTypes = {
  en: [
    { value: 'solo', label: 'Solo', IconComponent: Luggage },
    { value: 'couple', label: 'Couple', IconComponent: Heart },
    { value: 'family', label: 'Family', IconComponent: Users },
    { value: 'business', label: 'Business', IconComponent: Briefcase },
  ],
  hi: [
    { value: 'solo', label: 'अकेले', IconComponent: Luggage },
    { value: 'couple', label: 'जोड़े', IconComponent: Heart },
    { value: 'family', label: 'परिवार', IconComponent: Users },
    { value: 'business', label: 'व्यवसाय', IconComponent: Briefcase },
  ],
};

const budgetBands = {
  en: [
    { value: 'budget', label: 'Budget', range: '< ₹30k', color: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' },
    { value: 'mid-range', label: 'Mid-range', range: '₹30k - ₹70k', color: 'bg-blue-500/10 text-blue-700 dark:text-blue-400' },
    { value: 'premium', label: 'Premium', range: '₹70k - ₹150k', color: 'bg-purple-500/10 text-purple-700 dark:text-purple-400' },
    { value: 'luxury', label: 'Luxury', range: '> ₹150k', color: 'bg-amber-500/10 text-amber-700 dark:text-amber-400' },
  ],
  hi: [
    { value: 'budget', label: 'किफायती', range: '< ₹30k', color: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' },
    { value: 'mid-range', label: 'मध्य-श्रेणी', range: '₹30k - ₹70k', color: 'bg-blue-500/10 text-blue-700 dark:text-blue-400' },
    { value: 'premium', label: 'प्रीमियम', range: '₹70k - ₹150k', color: 'bg-purple-500/10 text-purple-700 dark:text-purple-400' },
    { value: 'luxury', label: 'लक्जरी', range: '> ₹150k', color: 'bg-amber-500/10 text-amber-700 dark:text-amber-400' },
  ],
};

type Step = 'locations' | 'dates' | 'profile' | 'travelers';

export function IntentCaptureSearch({ 
  onSubmit, 
  isLoading, 
  placeholder,
  lang = 'en' 
}: IntentCaptureSearchProps) {
  const [step, setStep] = useState<Step>('locations');
  const [intent, setIntent] = useState<TripIntent>({
    origin: '',
    destination: '',
    startDate: '',
    endDate: '',
    tripType: 'couple',
    budgetBand: 'mid-range',
    travelers: 2,
    dateFlexibility: 'flexible',
  });

  const t = {
    en: {
      whereFrom: "Where are you traveling from?",
      whereTo: "Where do you want to go?",
      locations: "Trip Locations",
      dates: "Travel Dates",
      whenStart: "Start Date",
      whenEnd: "End Date",
      tripProfile: "Trip Profile",
      travelers: "Travelers",
      tripType: "Trip Type",
      budget: "Budget Range",
      numTravelers: "Number of Travelers",
      dateFlexibility: "Date Flexibility",
      fixed: "Specific Dates",
      flexible: "Flexible Dates",
      findTrips: "Find Perfect Trips",
      continue: "Continue",
      back: "Back",
      selectTripType: "Select trip type",
      selectBudget: "Select budget",
      stepOf: "Step {current} of {total}",
      origin: "From",
      destination: "To",
    },
    hi: {
      whereFrom: "आप कहाँ से यात्रा कर रहे हैं?",
      whereTo: "आप कहाँ जाना चाहते हैं?",
      locations: "यात्रा स्थान",
      dates: "यात्रा तिथियां",
      whenStart: "आरंभ तिथि",
      whenEnd: "वापसी तिथि",
      tripProfile: "यात्रा प्रोफाइल",
      travelers: "यात्री",
      tripType: "यात्रा का प्रकार",
      budget: "बजट रेंज",
      numTravelers: "यात्रियों की संख्या",
      dateFlexibility: "तिथि लचीलापन",
      fixed: "विशिष्ट तिथियां",
      flexible: "लचीली तिथियां",
      findTrips: "परफेक्ट ट्रिप खोजें",
      continue: "जारी रखें",
      back: "वापस",
      selectTripType: "यात्रा प्रकार चुनें",
      selectBudget: "बजट चुनें",
      stepOf: "चरण {current} में से {total}",
      origin: "से",
      destination: "तक",
    },
  };

  const translations = t[lang];
  const tripTypeOptions = tripTypes[lang];
  const budgetOptions = budgetBands[lang];

  const stepNumbers = {
    locations: 1,
    dates: 2,
    profile: 3,
    travelers: 4,
  };

  const handleLocationsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (intent.origin.trim() && intent.destination.trim()) {
      setStep('dates');
    }
  };

  const handleDatesSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('profile');
  };

  const handleProfileContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('travelers');
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(intent);
  };

  const ProgressIndicator = ({ currentStep }: { currentStep: Step }) => {
    const steps: Step[] = ['locations', 'dates', 'profile', 'travelers'];
    const currentIndex = steps.indexOf(currentStep);

    return (
      <div className="flex items-center gap-1.5 mb-3">
        {steps.map((s, index) => (
          <div
            key={s}
            className={`flex-1 h-1 rounded-full transition-all ${
              index <= currentIndex ? 'bg-primary' : 'bg-muted'
            }`}
            data-testid={`progress-${s}`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <AnimatePresence mode="wait">
        {step === 'locations' ? (
          <motion.div
            key="locations"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <form onSubmit={handleLocationsSubmit}>
              <Card className="p-4 border-2 shadow-xl">
                <div className="space-y-3">
                  {/* Origin Input */}
                  <div className="flex items-center gap-3 p-3 bg-card border-2 border-card-border rounded-xl hover-elevate">
                    <MapPin className="w-5 h-5 text-muted-foreground flex-shrink-0" data-testid="icon-origin" />
                    <Input
                      value={intent.origin}
                      onChange={(e) => setIntent({ ...intent, origin: e.target.value })}
                      placeholder={translations.whereFrom}
                      className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-base placeholder:italic placeholder:text-muted-foreground"
                      disabled={isLoading}
                      data-testid="input-origin"
                      autoFocus
                    />
                  </div>

                  {/* Destination Input */}
                  <div className="flex items-center gap-3 p-3 bg-card border-2 border-card-border rounded-xl hover-elevate">
                    <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" data-testid="icon-search" />
                    <Input
                      value={intent.destination}
                      onChange={(e) => setIntent({ ...intent, destination: e.target.value })}
                      placeholder={translations.whereTo}
                      className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-base placeholder:italic placeholder:text-muted-foreground"
                      disabled={isLoading}
                      data-testid="input-destination"
                    />
                  </div>

                  {/* Continue Button */}
                  {intent.origin.trim() && intent.destination.trim() && (
                    <Button type="submit" size="default" className="w-full" data-testid="button-continue-locations">
                      <Sparkles className="w-4 h-4 mr-2" />
                      {translations.continue}
                    </Button>
                  )}
                </div>
              </Card>
            </form>
          </motion.div>
        ) : step === 'dates' ? (
          <motion.div
            key="dates"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="p-4 border-2 shadow-xl">
              <ProgressIndicator currentStep={step} />
              
              <form onSubmit={handleDatesSubmit} className="space-y-4">
                {/* Route Summary */}
                <div className="flex items-center justify-between pb-3 border-b">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-primary/10 rounded-lg">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{translations.origin} → {translations.destination}</p>
                      <p className="text-base font-semibold">{intent.origin} → {intent.destination}</p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setStep('locations')}
                    data-testid="button-back-to-locations"
                  >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    {translations.back}
                  </Button>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-3 text-foreground">{translations.dates}</h3>
                  
                  {/* Date Flexibility Toggle */}
                  <div className="space-y-3">
                    <Label className="text-xs font-semibold flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      {translations.dateFlexibility}
                    </Label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setIntent({ ...intent, dateFlexibility: 'flexible' })}
                        className={`flex-1 px-3 py-2 rounded-lg border-2 transition-all ${
                          intent.dateFlexibility === 'flexible'
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover-elevate'
                        }`}
                        data-testid="button-flexible-dates"
                      >
                        <div className="text-xs font-medium">{translations.flexible}</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setIntent({ ...intent, dateFlexibility: 'fixed' })}
                        className={`flex-1 px-3 py-2 rounded-lg border-2 transition-all ${
                          intent.dateFlexibility === 'fixed'
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover-elevate'
                        }`}
                        data-testid="button-fixed-dates"
                      >
                        <div className="text-xs font-medium">{translations.fixed}</div>
                      </button>
                    </div>

                    {/* Date Inputs (only show if fixed dates) */}
                    {intent.dateFlexibility === 'fixed' && (
                      <div className="space-y-2">
                        <div className="space-y-1">
                          <Label htmlFor="start-date" className="text-xs font-medium">{translations.whenStart}</Label>
                          <Input
                            id="start-date"
                            type="date"
                            value={intent.startDate || ''}
                            onChange={(e) => setIntent({ ...intent, startDate: e.target.value })}
                            data-testid="input-start-date"
                            className="h-9"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="end-date" className="text-xs font-medium">{translations.whenEnd}</Label>
                          <Input
                            id="end-date"
                            type="date"
                            value={intent.endDate || ''}
                            onChange={(e) => setIntent({ ...intent, endDate: e.target.value })}
                            data-testid="input-end-date"
                            className="h-9"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Continue Button */}
                <Button
                  type="submit"
                  size="default"
                  className="w-full"
                  data-testid="button-continue-dates"
                  disabled={intent.dateFlexibility === 'fixed' && (!intent.startDate || !intent.endDate)}
                >
                  {translations.continue}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </Card>
          </motion.div>
        ) : step === 'profile' ? (
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="p-4 border-2 shadow-xl">
              <ProgressIndicator currentStep={step} />
              
              <form onSubmit={handleProfileContinue} className="space-y-4">
                {/* Route Summary */}
                <div className="flex items-center justify-between pb-3 border-b">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-primary/10 rounded-lg">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{translations.origin} → {translations.destination}</p>
                      <p className="text-base font-semibold">{intent.origin} → {intent.destination}</p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setStep('dates')}
                    data-testid="button-back-to-dates"
                  >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    {translations.back}
                  </Button>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-3 text-foreground">{translations.tripProfile}</h3>
                  
                  {/* Trip Type Selection */}
                  <div className="space-y-2 mb-4">
                    <Label className="text-xs font-semibold flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-primary" />
                      {translations.tripType}
                    </Label>
                    <div className="grid grid-cols-4 gap-2">
                      {tripTypeOptions.map((type) => {
                        const Icon = type.IconComponent;
                        return (
                          <button
                            key={type.value}
                            type="button"
                            onClick={() => setIntent({ ...intent, tripType: type.value as any })}
                            className={`p-2 rounded-lg border-2 transition-all ${
                              intent.tripType === type.value
                                ? 'border-primary bg-primary/5'
                                : 'border-border hover-elevate'
                            }`}
                            data-testid={`button-trip-type-${type.value}`}
                          >
                            <div className="mb-1 flex justify-center">
                              <Icon className="w-5 h-5 text-primary" />
                            </div>
                            <div className="text-xs font-medium">{type.label}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget Band Selection */}
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold flex items-center gap-1.5">
                      <Wallet className="w-3.5 h-3.5 text-primary" />
                      {translations.budget}
                    </Label>
                    <div className="grid grid-cols-2 gap-2">
                      {budgetOptions.map((budget) => (
                        <button
                          key={budget.value}
                          type="button"
                          onClick={() => setIntent({ ...intent, budgetBand: budget.value as any })}
                          className={`p-2 rounded-lg border-2 transition-all ${
                            intent.budgetBand === budget.value
                              ? 'border-primary bg-primary/5'
                              : 'border-border hover-elevate'
                          }`}
                          data-testid={`button-budget-${budget.value}`}
                        >
                          <div className="text-xs font-semibold mb-0.5">{budget.label}</div>
                          <div className="text-xs text-muted-foreground">{budget.range}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Continue Button */}
                <Button
                  type="submit"
                  size="default"
                  className="w-full"
                  data-testid="button-continue-profile"
                >
                  {translations.continue}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="travelers"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="p-4 border-2 shadow-xl">
              <ProgressIndicator currentStep={step} />
              
              <form onSubmit={handleFinalSubmit} className="space-y-4">
                {/* Route Summary */}
                <div className="flex items-center justify-between pb-3 border-b">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-primary/10 rounded-lg">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{translations.origin} → {translations.destination}</p>
                      <p className="text-base font-semibold">{intent.origin} → {intent.destination}</p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setStep('profile')}
                    data-testid="button-back-to-profile"
                  >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    {translations.back}
                  </Button>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-3 text-foreground">{translations.travelers}</h3>
                  
                  {/* Travelers Count */}
                  <div className="space-y-2">
                    <Label htmlFor="travelers" className="text-xs font-semibold flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-primary" />
                      {translations.numTravelers}
                    </Label>
                    <Select
                      value={intent.travelers.toString()}
                      onValueChange={(value) => setIntent({ ...intent, travelers: parseInt(value) })}
                    >
                      <SelectTrigger id="travelers" data-testid="select-travelers" className="h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num} {num === 1 ? (lang === 'en' ? 'person' : 'व्यक्ति') : (lang === 'en' ? 'people' : 'लोग')}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="default"
                  className="w-full"
                  disabled={isLoading}
                  data-testid="button-find-trips"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      {lang === 'en' ? 'Searching...' : 'खोज रहे हैं...'}
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      {translations.findTrips}
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
