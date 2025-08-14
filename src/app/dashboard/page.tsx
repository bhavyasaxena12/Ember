'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, X, Undo } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { mockUsers } from '@/lib/mock-data';
import type { User } from '@/lib/types';
import { CompatibilityScore } from '@/components/compatibility-score';

function MatchCard({ user }: { user: User; onRemove: (id: string, action: 'like' | 'pass') => void }) {
  return (
    <motion.div
      className="absolute top-0"
      initial={{ scale: 0.95, y: 20, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0, scale: 0.5, transition: { duration: 0.3 } }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <Card className="relative w-full max-w-sm h-[60vh] overflow-hidden rounded-2xl shadow-2xl">
        <Image src={user.profilePicture} alt={user.name} layout="fill" objectFit="cover" data-ai-hint="person"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <CardContent className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-headline text-3xl font-bold">{user.name}, {user.age}</h2>
              <p className="text-sm opacity-90">{user.bio}</p>
            </div>
            {user.compatibilityScore && (
              <CompatibilityScore score={user.compatibilityScore} className="w-20 h-20 flex-shrink-0" />
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function DashboardPage() {
  const [users, setUsers] = useState<User[]>(mockUsers);

  const handleRemove = (id: string, action: 'like' | 'pass') => {
    // In a real app, you'd send this action to the backend.
    console.log(action, id);
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
  };

  const activeUser = users[users.length - 1];

  return (
    <div className="container mx-auto py-8">
      <div className="flex flex-col items-center justify-center gap-8">
        <div className="relative w-full max-w-sm h-[60vh] flex items-center justify-center">
          <AnimatePresence>
            {activeUser ? (
              <MatchCard key={activeUser.id} user={activeUser} onRemove={() => {}} />
            ) : (
              <Card className="w-full max-w-sm h-[60vh] flex flex-col items-center justify-center bg-muted rounded-2xl">
                  <p className="text-muted-foreground font-bold text-xl">No more profiles</p>
                  <p className="text-muted-foreground">Check back later!</p>
              </Card>
            )}
          </AnimatePresence>
        </div>

        {activeUser && (
            <div className="flex items-center gap-6">
            <Button
                variant="outline"
                size="icon"
                className="w-20 h-20 rounded-full border-4 border-amber-500 text-amber-500 hover:bg-amber-100 hover:text-amber-600 transition-transform hover:scale-110"
                onClick={() => handleRemove(activeUser.id, 'pass')}
            >
                <X className="w-10 h-10" />
            </Button>
            <Button
                variant="outline"
                size="icon"
                className="w-24 h-24 rounded-full border-4 border-primary text-primary hover:bg-red-100 hover:text-primary transition-transform hover:scale-110"
                onClick={() => handleRemove(activeUser.id, 'like')}
            >
                <Heart className="w-12 h-12 fill-current" />
            </Button>
            <Button
                variant="outline"
                size="icon"
                className="w-20 h-20 rounded-full border-4 border-gray-500 text-gray-500 hover:bg-gray-100 hover:text-gray-600 transition-transform hover:scale-110"
                onClick={() => alert("Undo feature coming soon!")}
            >
                <Undo className="w-8 h-8" />
            </Button>
            </div>
        )}
      </div>
    </div>
  );
}
