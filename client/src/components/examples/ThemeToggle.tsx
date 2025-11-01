import { ThemeToggle } from '../ThemeToggle';

export default function ThemeToggleExample() {
  return (
    <div className="p-8 flex items-center justify-center min-h-[200px]">
      <div className="space-y-4 text-center">
        <h3 className="text-lg font-semibold">Dark Mode Toggle</h3>
        <ThemeToggle />
        <p className="text-sm text-muted-foreground">
          Toggle between light and dark themes
        </p>
      </div>
    </div>
  );
}
