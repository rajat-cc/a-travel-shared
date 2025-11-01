import { InvestorValueSheet } from '../InvestorValueSheet';

export default function InvestorValueSheetExample() {
  return (
    <div className="p-8 min-h-screen bg-background relative">
      <div className="max-w-2xl mx-auto space-y-6">
        <h2 className="text-2xl font-bold">Investor Value Overlay Demo</h2>
        <p className="text-muted-foreground">
          Click the "Why This Matters" button in the top-right corner to see conversion metrics.
        </p>
      </div>
      <InvestorValueSheet />
    </div>
  );
}
