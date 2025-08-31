import ImageGeneration from '@/components/image-generation';
import Header from '@/components/header';

export default function ImageGenerationPage() {
  return (
    <div className="flex flex-col h-full bg-background">
      <Header />
      <main className="flex-1 flex flex-col items-center py-6 px-4 overflow-hidden">
        <ImageGeneration />
      </main>
    </div>
  );
}
