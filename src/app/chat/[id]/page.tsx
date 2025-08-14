'use client';

import { useState } from 'react';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { ArrowLeft, MoreVertical, Send, Shield } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getMockChatById, currentUser } from '@/lib/mock-data';
import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { IcebreakerGenerator } from '@/components/chat/icebreaker-generator';

export default function ChatPage() {
  const params = useParams();
  const chatId = params.id as string;
  const chat = getMockChatById(chatId);

  const [messages, setMessages] = useState<Message[]>(chat?.messages || []);
  const [inputText, setInputText] = useState('');

  if (!chat) {
    return notFound();
  }

  const otherUser = chat.users.find((u) => u.id !== currentUser.id)!;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim() === '') return;
    
    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      senderId: currentUser.id,
      text: inputText,
      timestamp: new Date(),
      isRead: false,
    };

    setMessages([...messages, newMessage]);
    setInputText('');
  };

  const isNewMatch = messages.length <= 2;

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="flex items-center gap-4 p-3 border-b bg-card sticky top-0 z-10">
        <Link href="/chat">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-6 w-6" />
          </Button>
        </Link>
        <Avatar className="h-10 w-10">
          <AvatarImage src={otherUser.profilePicture} alt={otherUser.name} data-ai-hint="person"/>
          <AvatarFallback>{otherUser.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-grow">
          <h2 className="font-bold">{otherUser.name}</h2>
          <p className="text-xs text-green-500">Online</p>
        </div>
        <Button variant="ghost" size="icon">
          <MoreVertical className="h-6 w-6" />
        </Button>
      </header>
      
      {/* Messages */}
      <div className="flex-grow overflow-y-auto p-4 space-y-4">
        <div className="text-center my-2">
            <p className="text-xs text-muted-foreground">You matched with {otherUser.name} yesterday</p>
            <Button variant="outline" size="sm" className="mt-2 text-primary border-primary hover:bg-primary/10">
                <Shield className="mr-2 h-4 w-4"/>
                Safety Tips
            </Button>
        </div>

        {isNewMatch && <IcebreakerGenerator onQuestionSelect={setInputText} />}

        {messages.map((msg, index) => {
          const isCurrentUser = msg.senderId === currentUser.id;
          return (
            <div
              key={index}
              className={cn('flex items-end gap-2', isCurrentUser ? 'justify-end' : 'justify-start')}
            >
              {!isCurrentUser && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={otherUser.profilePicture} alt={otherUser.name} data-ai-hint="person" />
                  <AvatarFallback>{otherUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-xs md:max-w-md p-3 rounded-2xl',
                  isCurrentUser
                    ? 'bg-primary text-primary-foreground rounded-br-lg'
                    : 'bg-card text-card-foreground border rounded-bl-lg'
                )}
              >
                <p>{msg.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <footer className="p-3 border-t bg-card sticky bottom-[80px] md:bottom-0">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <Input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Send a message..."
            className="flex-grow"
          />
          <Button type="submit" size="icon" className="rounded-full flex-shrink-0 bg-accent hover:bg-accent/90">
            <Send className="h-5 w-5" />
          </Button>
        </form>
      </footer>
    </div>
  );
}
