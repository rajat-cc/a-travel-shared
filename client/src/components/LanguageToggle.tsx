import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface LanguageToggleProps {
  language: 'en' | 'hi';
  onChange: (lang: 'en' | 'hi') => void;
}

export default function LanguageToggle({ language, onChange }: LanguageToggleProps) {
  return (
    <div className="flex items-center gap-3" data-testid="language-toggle">
      <Label htmlFor="lang-switch" className="text-sm font-medium">
        EN
      </Label>
      <Switch
        id="lang-switch"
        checked={language === 'hi'}
        onCheckedChange={(checked) => onChange(checked ? 'hi' : 'en')}
        data-testid="switch-language"
      />
      <Label htmlFor="lang-switch" className="text-sm font-medium">
        HI
      </Label>
    </div>
  );
}
