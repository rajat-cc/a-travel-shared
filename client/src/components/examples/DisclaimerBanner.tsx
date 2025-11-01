import DisclaimerBanner from '../DisclaimerBanner';

export default function DisclaimerBannerExample() {
  return (
    <div className="p-6 min-h-screen relative">
      <div className="text-center text-muted-foreground">
        The disclaimer banner appears at the bottom of the screen
      </div>
      <DisclaimerBanner language="en" />
    </div>
  );
}
