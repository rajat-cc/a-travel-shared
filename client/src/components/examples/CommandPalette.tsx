import CommandPalette from '../CommandPalette';

export default function CommandPaletteExample() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-12">
      <div className="w-full">
        <CommandPalette
          onSubmit={(prompt) => console.log('Prompt submitted:', prompt)}
          language="en"
        />
      </div>
    </div>
  );
}
