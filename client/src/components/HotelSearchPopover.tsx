import { useState } from 'react';
import { Check, MapPin, DollarSign, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface Hotel {
  id: string;
  name: string;
  tier: string;
  distanceFromCenter: string;
  pricePerNight: number;
  rating: number;
}

interface HotelSearchPopoverProps {
  currentHotel: string;
  onSelect: (hotel: Hotel) => void;
  hotels: Hotel[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function HotelSearchPopover({
  currentHotel,
  onSelect,
  hotels,
  open,
  onOpenChange,
}: HotelSearchPopoverProps) {
  const [selectedHotel, setSelectedHotel] = useState(currentHotel);

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          className="justify-between w-full"
          data-testid="button-hotel-search"
        >
          <Search className="mr-2 h-4 w-4" />
          Change Hotel
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[400px] p-0" align="start">
        <Command>
          <CommandInput placeholder="Search hotels..." data-testid="input-hotel-search" />
          <CommandList>
            <CommandEmpty>No hotels found.</CommandEmpty>
            <CommandGroup>
              <AnimatePresence>
                {hotels.map((hotel) => (
                  <motion.div
                    key={hotel.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <CommandItem
                      value={hotel.name}
                      onSelect={() => {
                        setSelectedHotel(hotel.name);
                        onSelect(hotel);
                        onOpenChange(false);
                      }}
                      className="flex items-start gap-3 p-3 cursor-pointer"
                      data-testid={`item-hotel-${hotel.id}`}
                    >
                      <Check
                        className={cn(
                          'mt-1 h-4 w-4 flex-shrink-0',
                          selectedHotel === hotel.name ? 'opacity-100' : 'opacity-0'
                        )}
                      />
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm">{hotel.name}</span>
                          <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                            {hotel.tier}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            <span>{hotel.distanceFromCenter}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3" />
                            <span>₹{hotel.pricePerNight.toLocaleString()}/night</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="text-yellow-500">★</span>
                            <span>{hotel.rating}</span>
                          </div>
                        </div>
                      </div>
                    </CommandItem>
                  </motion.div>
                ))}
              </AnimatePresence>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
