import ChatInterface from '../ChatInterface';

export default function ChatInterfaceExample() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <ChatInterface
        initialPrompt="I want to go to Coorg"
        onComplete={(answers) => console.log('Answers:', answers)}
        language="en"
      />
    </div>
  );
}
