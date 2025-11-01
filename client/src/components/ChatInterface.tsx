import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Bot, User, Sparkles } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  isQuestion?: boolean;
}

interface ChatInterfaceProps {
  onComplete: (answers: Record<string, string>) => void;
  language: 'en' | 'hi';
  initialPrompt: string;
}

export default function ChatInterface({ onComplete, language, initialPrompt }: ChatInterfaceProps) {
  //todo: remove mock functionality
  const [messages, setMessages] = useState<Message[]>([
    { role: 'user', content: initialPrompt },
    {
      role: 'assistant',
      content: language === 'en'
        ? "Great! I'll help you plan your trip to Coorg. Let me ask a few quick questions to personalize your itinerary."
        : "बढ़िया! मैं कूर्ग की आपकी यात्रा की योजना बनाने में मदद करूंगा। आपकी यात्रा को व्यक्तिगत बनाने के लिए मुझे कुछ त्वरित प्रश्न पूछने दें।"
    },
    {
      role: 'assistant',
      content: language === 'en' ? "What's your budget for this trip? (in INR)" : "इस यात्रा के लिए आपका बजट क्या है? (₹ में)",
      isQuestion: true
    }
  ]);
  
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const questions = [
    { key: 'budget', en: "What's your budget for this trip? (in INR)", hi: "इस यात्रा के लिए आपका बजट क्या है? (₹ में)" },
    { key: 'dates', en: "When are you planning to travel? (e.g., Dec 15-18)", hi: "आप कब यात्रा करने की योजना बना रहे हैं? (जैसे, 15-18 दिसंबर)" },
    { key: 'travelers', en: "How many people are traveling?", hi: "कितने लोग यात्रा कर रहे हैं?" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentAnswer.trim()) return;

    const userMessage: Message = { role: 'user', content: currentAnswer };
    const currentQuestion = questions[currentQuestionIndex];
    
    setMessages(prev => [...prev, userMessage]);
    setAnswers(prev => ({ ...prev, [currentQuestion.key]: currentAnswer }));
    setCurrentAnswer('');

    if (currentQuestionIndex < questions.length - 1) {
      setTimeout(() => {
        const nextQuestion = questions[currentQuestionIndex + 1];
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: language === 'en' ? nextQuestion.en : nextQuestion.hi,
          isQuestion: true
        }]);
        setCurrentQuestionIndex(prev => prev + 1);
      }, 500);
    } else {
      setTimeout(() => {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: language === 'en'
            ? "Perfect! I have all the information I need. Let me create personalized itineraries for you..."
            : "बिल्कुल सही! मेरे पास वह सारी जानकारी है जो मुझे चाहिए। मैं आपके लिए व्यक्तिगत यात्रा कार्यक्रम बनाता हूं..."
        }]);
      }, 500);

      setTimeout(() => {
        onComplete({ ...answers, [currentQuestion.key]: currentAnswer });
      }, 2000);
    }
  };

  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-3xl mx-auto"
    >
      <Card className="rounded-2xl shadow-xl border-border/30 overflow-hidden bg-gradient-to-br from-card/90 to-card/50 backdrop-blur-sm">
        <div className="max-h-[500px] overflow-y-auto p-6 space-y-4">
          <AnimatePresence mode="popLayout">
            {messages.map((message, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted/50'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
                {message.role === 'user' && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        <div className="border-t border-border/30 p-4 bg-background/50 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <Input
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder={language === 'en' ? 'Type your answer...' : 'अपना उत्तर टाइप करें...'}
              className="flex-1 h-12 bg-background/80"
              data-testid="input-chat-answer"
              autoFocus
            />
            <Button
              type="submit"
              size="lg"
              className="h-12 px-6"
              data-testid="button-submit-answer"
            >
              <Sparkles className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>
    </motion.div>
  );
}
