'use client';

import { generateConversationTopics } from '@/ai/flows/generate-conversation-topics';
import { useEffect, useState, useTransition } from 'react';
import { Button } from './ui/button';
import { Loader2 } from 'lucide-react';

interface TopicSuggestionsProps {
  onTopicSelect: (topic: string) => void;
}

export default function TopicSuggestions({ onTopicSelect }: TopicSuggestionsProps) {
  const [topics, setTopics] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    startTransition(async () => {
      try {
        const { topics: fetchedTopics } = await generateConversationTopics({
          interests: 'Technology, Art, Travel, Science, Books',
        });
        setTopics(fetchedTopics.split(',').map((t) => t.trim()).filter(t => t.length > 0));
      } catch (error) {
        // Handle error silently or show a message
        console.error("Failed to fetch topics:", error);
      }
    });
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-center animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold font-headline">Welcome to Co-Bird!</h2>
      <p className="text-muted-foreground max-w-md">
        I'm an AI-powered chatbot. You can start our conversation by asking me anything, or select a topic below.
      </p>
      <div className="flex flex-wrap justify-center gap-3 mt-4">
        {isPending ? (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Generating ideas...</span>
          </div>
        ) : (
          topics.map((topic, index) => (
            <Button
              key={index}
              variant="outline"
              onClick={() => onTopicSelect(topic)}
              className="bg-card hover:bg-accent hover:border-primary/50 border-dashed"
            >
              {topic}
            </Button>
          ))
        )}
      </div>
    </div>
  );
}
