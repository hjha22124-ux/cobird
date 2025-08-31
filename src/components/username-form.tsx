'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface UsernameFormProps {
  onUsernameSubmit: (username: string) => void;
}

export default function UsernameForm({ onUsernameSubmit }: UsernameFormProps) {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (name.trim()) {
      onUsernameSubmit(name.trim());
    }
  };

  return (
    <div className="flex items-center justify-center h-full animate-in fade-in duration-500">
      <Card className="w-full max-w-sm shadow-lg border-primary/20">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold font-headline">Welcome to Co-Bird!</CardTitle>
          <CardDescription className="pt-2">Please enter your name to start chatting.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name..."
              required
              className="text-center"
            />
            <Button type="submit" disabled={!name.trim()}>
              <span>Continue</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
