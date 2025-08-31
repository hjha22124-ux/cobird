import { Bot, LogOut } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';

interface HeaderProps {
    onLogout?: () => void;
}

export default function Header({ onLogout }: HeaderProps) {
  return (
    <header className="bg-card/80 backdrop-blur-sm border-b sticky top-0 z-10">
      <div className="max-w-5xl mx-auto flex items-center justify-between p-4">
        <Link href="/" className="flex items-center gap-3">
          <Bot className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-bold text-foreground font-headline">Co-Bird</h1>
        </Link>
        <nav className="flex items-center gap-2">
            <Button asChild variant="ghost">
                <Link href="/">Chat</Link>
            </Button>
            {onLogout && (
                <Button onClick={onLogout} variant="ghost" size="icon" aria-label="Log out">
                    <LogOut className="w-5 h-5" />
                </Button>
            )}
        </nav>
      </div>
    </header>
  );
}
