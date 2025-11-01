import ProcessingRoadmap from '../ProcessingRoadmap';

export default function ProcessingRoadmapExample() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <ProcessingRoadmap
        onComplete={() => console.log('Processing complete')}
        onCancel={() => console.log('Processing cancelled')}
        language="en"
      />
    </div>
  );
}
