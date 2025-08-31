'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { generateImage } from '@/ai/flows/generate-image';
import Image from 'next/image';
import { Loader2, ImageIcon } from 'lucide-react';

export default function ImageGeneration() {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    startTransition(async () => {
      setImageUrl(null);
      try {
        const result = await generateImage({ prompt });
        if (result.imageUrl) {
          setImageUrl(result.imageUrl);
        } else {
          toast({
            variant: 'destructive',
            title: 'Image generation failed.',
            description: 'The AI could not generate an image for that prompt.',
          });
        }
      } catch (error) {
        console.error(error);
        toast({
          variant: 'destructive',
          title: 'Uh oh! Something went wrong.',
          description: 'There was a problem with the image generation.',
        });
      }
    });
  };

  return (
    <Card className="w-full max-w-2xl shadow-lg border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ImageIcon className="w-6 h-6 text-primary" />
          <span>AI Image Generation</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter a prompt to generate an image..."
              className="flex-1"
              disabled={isPending}
            />
            <Button type="submit" disabled={isPending || !prompt.trim()}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                'Generate'
              )}
            </Button>
          </div>
        </form>

        <div className="mt-6 flex justify-center items-center aspect-square bg-muted/50 rounded-lg border-dashed border-2 border-border">
          {isPending ? (
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p>Generating your image...</p>
            </div>
          ) : imageUrl ? (
            <Image
              src={imageUrl}
              alt={prompt}
              width={512}
              height={512}
              className="rounded-lg object-contain"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <ImageIcon className="w-10 h-10" />
              <p>Your generated image will appear here.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
