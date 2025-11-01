import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sun, MapPin, TrendingUp } from 'lucide-react';

interface ItineraryCardProps {
  id: string;
  title: string;
  rationale: string;
  weatherScore: number;
  areaScore: number;
  nights: number;
  legs: number;
  pois: number;
  priceInr: number;
  onSelect: (id: string) => void;
}

export function ItineraryCard({
  id,
  title,
  rationale,
  weatherScore,
  areaScore,
  nights,
  legs,
  pois,
  priceInr,
  onSelect,
}: ItineraryCardProps) {
  return (
    <Card className="rounded-2xl hover-elevate transition-shadow" data-testid={`card-itinerary-${id}`}>
      <CardHeader className="gap-4">
        <CardTitle className="text-xl" data-testid={`text-title-${id}`}>{title}</CardTitle>
        <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-rationale-${id}`}>
          {rationale}
        </p>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="rounded-full px-4 py-1.5" data-testid={`badge-weather-${id}`}>
            <Sun className="w-4 h-4 mr-1.5" />
            <span className="text-xs font-medium uppercase tracking-wide">
              Weather: {weatherScore}/100
            </span>
          </Badge>
          <Badge variant="secondary" className="rounded-full px-4 py-1.5" data-testid={`badge-area-${id}`}>
            <MapPin className="w-4 h-4 mr-1.5" />
            <span className="text-xs font-medium uppercase tracking-wide">
              Area Fit: {areaScore}/100
            </span>
          </Badge>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-3 rounded-lg bg-muted/50">
            <div className="text-2xl font-bold font-mono" data-testid={`text-nights-${id}`}>{nights}</div>
            <div className="text-xs text-muted-foreground">Nights</div>
          </div>
          <div className="p-3 rounded-lg bg-muted/50">
            <div className="text-2xl font-bold font-mono" data-testid={`text-legs-${id}`}>{legs}</div>
            <div className="text-xs text-muted-foreground">Legs</div>
          </div>
          <div className="p-3 rounded-lg bg-muted/50">
            <div className="text-2xl font-bold font-mono" data-testid={`text-pois-${id}`}>{pois}</div>
            <div className="text-xs text-muted-foreground">POIs</div>
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-3xl font-bold font-mono" data-testid={`text-price-${id}`}>
              ₹{priceInr.toLocaleString('en-IN')}
            </span>
            <span className="text-sm text-muted-foreground">total</span>
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <Button 
          onClick={() => onSelect(id)} 
          className="w-full h-10"
          data-testid={`button-select-${id}`}
        >
          View Breakdown
        </Button>
      </CardFooter>
    </Card>
  );
}
