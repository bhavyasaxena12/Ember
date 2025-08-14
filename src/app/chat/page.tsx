import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { mockChats, currentUser } from '@/lib/mock-data';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export default function ChatListPage() {
  return (
    <div className="container mx-auto py-4">
      <Card className="max-w-2xl mx-auto rounded-2xl shadow-lg border-none">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Chats</CardTitle>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search matches..." className="pl-10" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-2">
            {mockChats.map((chat) => {
              const otherUser = chat.users.find(u => u.id !== currentUser.id)!;
              const lastMessage = chat.messages[chat.messages.length - 1];
              const isUnread = !lastMessage.isRead && lastMessage.senderId !== currentUser.id;

              return (
                <Link href={`/chat/${chat.id}`} key={chat.id}>
                  <div className={cn("flex items-center gap-4 p-3 rounded-lg transition-colors", isUnread ? "bg-secondary" : "hover:bg-muted")}>
                    <Avatar className="h-16 w-16 border-2 border-primary/20">
                      <AvatarImage src={otherUser.profilePicture} alt={otherUser.name} data-ai-hint="person"/>
                      <AvatarFallback>{otherUser.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                      <h3 className="font-bold text-lg">{otherUser.name}</h3>
                      <p className={cn("text-sm truncate", isUnread ? "text-foreground font-semibold" : "text-muted-foreground")}>
                        {lastMessage.text}
                      </p>
                    </div>
                    {isUnread && (
                       <Badge className="bg-primary text-primary-foreground">New</Badge>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
