import { LanguageToggle } from '../LanguageToggle';

export default function LanguageToggleExample() {
  return (
    <div className="p-8 flex items-center justify-center min-h-[200px]">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Language Selector</h3>
        <LanguageToggle onChange={(lang) => console.log('Language changed to:', lang)} />
        <p className="text-sm text-muted-foreground">
          Switch persists to localStorage
        </p>
      </div>
    </div>
  );
}
