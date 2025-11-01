import { CommandPalette } from '../CommandPalette';

export default function CommandPaletteExample() {
  return (
    <div className="p-8 min-h-[300px] flex items-center justify-center bg-background">
      <CommandPalette
        onSubmit={(query) => console.log('Query submitted:', query)}
        isLoading={false}
      />
    </div>
  );
}
