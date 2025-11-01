import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface CommandPaletteProps {
  onSubmit: (query: string) => void;
  isLoading?: boolean;
  placeholder?: string;
}

export function CommandPalette({ onSubmit, isLoading, placeholder }: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSubmit(query);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex items-center gap-3 p-4 bg-card border border-card-border rounded-2xl shadow-2xl">
          <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" data-testid="icon-search" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder || "Where do you want to go? Tell me everything..."}
            className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-base placeholder:italic placeholder:text-muted-foreground"
            disabled={isLoading}
            data-testid="input-destination-prompt"
          />
          {isLoading && <Loader2 className="w-5 h-5 text-primary animate-spin" data-testid="icon-loading" />}
          {!isLoading && query.trim() && (
            <Button type="submit" size="sm" data-testid="button-submit-prompt">
              Plan Trip
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
