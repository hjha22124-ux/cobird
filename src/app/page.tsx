import Header from '@/components/header';
import Chat from '@/components/chat';

export default function Home() {
  return (
    <div className="flex flex-col h-full bg-background">
      <Header />
      <main className="flex-1 flex flex-col items-center py-6 px-4 overflow-hidden">
        <Chat />
      </main>
    </div>
  );
}
