'use client';

import { useState, useTransition } from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { generateIcebreakersAction } from '@/app/actions/ai';
import { Skeleton } from '../ui/skeleton';

export function IcebreakerGenerator({ onQuestionSelect }: { onQuestionSelect: (q: string) => void }) {
  const [isPending, startTransition] = useTransition();
  const [questions, setQuestions] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = () => {
    startTransition(async () => {
      setError(null);
      // In a real app, you would fetch actual quiz results for both users.
      const mockInput = {
        userQuizResults: 'Loves dogs, prefers quiet nights in, values emotional support.',
        matchedUserQuizResults: 'Loves cats, enjoys outdoor adventures, values a shared sense of humor.',
      };
      const result = await generateIcebreakersAction(mockInput);
      if (result.success) {
        setQuestions(result.questions);
      } else {
        setError(result.error || 'An unknown error occurred.');
      }
    });
  };

  if (questions.length > 0) {
    return (
      <Card className="mb-4 bg-secondary border-primary/20">
        <CardContent className="p-4 space-y-2">
          <h4 className="font-bold flex items-center gap-2"><Sparkles className="w-4 h-4 text-accent" /> Icebreakers</h4>
          {questions.map((q, i) => (
            <button
              key={i}
              onClick={() => onQuestionSelect(q)}
              className="block w-full text-left p-2 rounded-md hover:bg-background transition-colors text-sm"
            >
              "{q}"
            </button>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="my-4 text-center">
        {isPending ? (
            <div className="space-y-2">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
            </div>
        ) : (
            <Button onClick={handleGenerate} variant="outline" className="border-accent text-accent hover:bg-accent/10 hover:text-accent">
                <Sparkles className="mr-2 h-4 w-4" />
                Suggest Icebreakers
            </Button>
        )}
        {error && <p className="text-destructive text-sm mt-2">{error}</p>}
    </div>
  );
}
