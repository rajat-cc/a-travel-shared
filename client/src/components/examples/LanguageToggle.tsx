import { useState } from 'react';
import LanguageToggle from '../LanguageToggle';

export default function LanguageToggleExample() {
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  
  return (
    <div className="p-6">
      <LanguageToggle language={language} onChange={setLanguage} />
      <p className="mt-4 text-sm text-muted-foreground">Current: {language.toUpperCase()}</p>
    </div>
  );
}
