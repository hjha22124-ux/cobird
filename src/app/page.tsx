'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/header';
import Chat from '@/components/chat';
import UsernameForm from '@/components/username-form';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const [username, setUsername] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUsername = localStorage.getItem('co-bird-username');
    if (storedUsername) {
      setUsername(storedUsername);
    }
    setLoading(false);
  }, []);

  const handleUsernameSubmit = (newUsername: string) => {
    localStorage.setItem('co-bird-username', newUsername);
    setUsername(newUsername);
  };

  const handleLogout = () => {
    localStorage.removeItem('co-bird-username');
    setUsername(null);
  };
  
  if (loading) {
    return (
        <div className="flex flex-col h-full bg-background">
            <Header onLogout={username ? handleLogout : undefined} />
            <main className="flex-1 flex flex-col items-center justify-center py-6 px-4">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </main>
        </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-background">
      <Header onLogout={username ? handleLogout : undefined} />
      <main className="flex-1 flex flex-col items-center py-6 px-4 overflow-hidden">
        {username ? <Chat username={username} /> : <UsernameForm onUsernameSubmit={handleUsernameSubmit} />}
      </main>
    </div>
  );
}
