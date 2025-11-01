import { useState, useEffect } from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

interface LanguageToggleProps {
  onChange?: (lang: 'en' | 'hi') => void;
}

export function LanguageToggle({ onChange }: LanguageToggleProps) {
  const [lang, setLang] = useState<'en' | 'hi'>('en');

  useEffect(() => {
    const saved = localStorage.getItem('tripweave-lang') as 'en' | 'hi' | null;
    if (saved) {
      setLang(saved);
    }
  }, []);

  const handleToggle = (checked: boolean) => {
    const newLang = checked ? 'hi' : 'en';
    setLang(newLang);
    localStorage.setItem('tripweave-lang', newLang);
    onChange?.(newLang);
  };

  return (
    <div className="flex items-center gap-2" data-testid="container-language-toggle">
      <Label 
        htmlFor="lang-toggle" 
        className={`text-sm font-medium ${lang === 'en' ? 'text-foreground' : 'text-muted-foreground'}`}
        data-testid="label-en"
      >
        EN
      </Label>
      <Switch
        id="lang-toggle"
        checked={lang === 'hi'}
        onCheckedChange={handleToggle}
        data-testid="switch-language"
      />
      <Label 
        htmlFor="lang-toggle" 
        className={`text-sm font-medium ${lang === 'hi' ? 'text-foreground' : 'text-muted-foreground'}`}
        data-testid="label-hi"
      >
        HI
      </Label>
    </div>
  );
}
