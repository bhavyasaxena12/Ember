
'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, X, Undo } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { mockUsers } from '@/lib/mock-data';
import type { User } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { CompatibilityScore } from '@/components/compatibility-score';

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

function MatchCard({ user, onRemove }: { user: User; onRemove: (id: string, action: 'like' | 'pass') => void }) {
    
    const cardVariants = {
        initial: { scale: 0.9, y: 30, opacity: 0 },
        animate: { scale: 1, y: 0, opacity: 1, transition: { type: 'spring', stiffness: 150, damping: 20 } },
        exit: (direction: number) => ({
            x: direction > 0 ? 500 : -500,
            opacity: 0,
            scale: 0.8,
            transition: { duration: 0.4, ease: "easeIn" }
        }),
        drag: { scale: 1.05, boxShadow: "0px 10px 30px rgba(0,0,0,0.2)" }
    };

  return (
    <motion.div
      key={user.id}
      className="absolute top-0"
      custom={0}
      variants={cardVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      whileDrag="drag"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={1}
      onDragEnd={(e, { offset, velocity }) => {
        const swipe = swipePower(offset.x, velocity.x);

        if (swipe < -swipeConfidenceThreshold) {
          onRemove(user.id, 'pass');
        } else if (swipe > swipeConfidenceThreshold) {
          onRemove(user.id, 'like');
        }
      }}
    >
      <Card className="relative w-full max-w-sm h-[70vh] overflow-hidden rounded-2xl shadow-2xl border-none">
        <Image src={user.profilePicture} alt={user.name} layout="fill" objectFit="cover" className="brightness-90" data-ai-hint="person"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        
        <CardContent className="absolute bottom-0 left-0 right-0 p-6 text-white flex flex-col justify-end h-full">
            <div className="flex-grow"/>
            <div className="flex items-end justify-between gap-4">
                <div className="max-w-[70%]">
                    <h2 className="font-headline text-4xl font-bold">{user.name}, {user.age}</h2>
                    <p className="text-sm opacity-90 mt-2 line-clamp-3">{user.bio}</p>
                </div>
                {user.compatibilityScore && (
                    <div className="flex-shrink-0">
                        <CompatibilityScore score={user.compatibilityScore} className="w-24 h-24" />
                    </div>
                )}
          </div>
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/20">
              {user.interests.slice(0, 4).map(interest => (
                  <Badge key={interest} variant="secondary" className="bg-white/10 text-white backdrop-blur-sm">{interest}</Badge>
              ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function DashboardPage() {
  const [users, setUsers] = useState<User[]>(mockUsers.slice().reverse()); // Show users from the top
  const [exitingDirection, setExitingDirection] = useState(0);

  const handleAction = (action: 'like' | 'pass') => {
    if (users.length === 0) return;
    const direction = action === 'like' ? 1 : -1;
    setExitingDirection(direction);
    removeTopCard();
    // In a real app, you'd send this action to the backend.
    console.log(action, users[users.length - 1].id);
  };
  
  const handleRemoveFromCard = (id: string, action: 'like' | 'pass') => {
    // This function is for the card's onDragEnd, it ensures the top card is removed
    const direction = action === 'like' ? 1 : -1;
    setExitingDirection(direction);
    removeTopCard();
     // In a real app, you'd send this action to the backend.
    console.log(action, id);
  }

  const removeTopCard = () => {
    setUsers((prevUsers) => prevUsers.slice(0, prevUsers.length - 1));
  }

  const activeUser = users[users.length - 1];

  return (
    <div className="container mx-auto py-8 flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] md:min-h-screen">
      <div className="relative w-full max-w-sm h-[70vh] flex items-center justify-center mb-8">
        <AnimatePresence custom={exitingDirection}>
          {activeUser && (
             <MatchCard key={activeUser.id} user={activeUser} onRemove={handleRemoveFromCard} />
          )}
        </AnimatePresence>
        {!activeUser && (
            <motion.div initial={{opacity: 0, scale: 0.8}} animate={{opacity: 1, scale: 1}}>
                <Card className="w-full max-w-sm h-[70vh] flex flex-col items-center justify-center bg-muted rounded-2xl text-center p-4">
                    <p className="font-bold text-2xl text-muted-foreground font-headline">No More Profiles</p>
                    <p className="text-muted-foreground mt-2">You've seen everyone in your area. Try adjusting your filters or check back later for new people!</p>
                </Card>
            </motion.div>
        )}
      </div>

    {activeUser && (
        <div className="flex items-center justify-center gap-4 md:gap-6">
        <Button
            variant="outline"
            size="icon"
            className="w-16 h-16 md:w-20 md:h-20 rounded-full border-[3px] border-amber-500 text-amber-500 hover:bg-amber-500/10 hover:text-amber-500 transition-all duration-300 ease-in-out transform hover:scale-110 shadow-lg"
            onClick={() => handleAction('pass')}
        >
            <X className="w-8 h-8 md:w-10 md:h-10" />
        </Button>
        <Button
            variant="outline"
            size="icon"
            className="w-20 h-20 md:w-24 md:h-24 rounded-full border-[3px] border-primary text-primary bg-background/50 backdrop-blur-sm hover:bg-primary/10 transition-all duration-300 ease-in-out transform hover:scale-110 shadow-lg"
            onClick={() => handleAction('like')}
        >
            <Heart className="w-10 h-10 md:w-12 md:h-12 fill-current" />
        </Button>
        <Button
            variant="outline"
            size="icon"
            className="w-16 h-16 md:w-20 md:h-20 rounded-full border-[3px] border-gray-500 text-gray-500 hover:bg-gray-500/10 hover:text-gray-500 transition-all duration-300 ease-in-out transform hover:scale-110 shadow-lg"
            onClick={() => alert("Undo feature coming soon!")}
        >
            <Undo className="w-6 h-6 md:w-8 md:h-8" />
        </Button>
        </div>
    )}
    </div>
  );
}
