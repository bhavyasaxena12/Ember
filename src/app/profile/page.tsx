'use client'

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { currentUser } from '@/lib/mock-data';
import { ChevronRight, Edit, LogOut, Settings, Shield } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { signOutUser } from '@/lib/auth';

export default function ProfilePage() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOutUser();
    router.push('/');
  }

  return (
    <div className="container mx-auto py-8">
      <Card className="max-w-2xl mx-auto rounded-2xl shadow-lg border-none">
        <CardHeader className="text-center">
          <div className="relative w-32 h-32 mx-auto">
            <Avatar className="w-32 h-32 border-4 border-primary">
              <AvatarImage src={currentUser.profilePicture} alt={currentUser.name} data-ai-hint="person" />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <Button size="icon" variant="secondary" className="absolute bottom-0 right-0 rounded-full">
              <Edit className="w-4 h-4" />
            </Button>
          </div>
          <CardTitle className="font-headline text-4xl mt-4">{currentUser.name}, {currentUser.age}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <h3 className="font-bold mb-2">About Me</h3>
            <p className="text-muted-foreground">{currentUser.bio}</p>
          </div>
          
          <div className="text-center">
            <h3 className="font-bold mb-2">Interests</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {currentUser.interests.map(interest => (
                <Badge key={interest} variant="secondary" className="text-md py-1 px-3">{interest}</Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Link href="#" className="flex items-center justify-between p-4 rounded-lg hover:bg-muted transition-colors">
              <div className="flex items-center gap-4">
                <Settings className="w-5 h-5 text-muted-foreground" />
                <span className="font-semibold">Settings</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
            <Link href="#" className="flex items-center justify-between p-4 rounded-lg hover:bg-muted transition-colors">
              <div className="flex items-center gap-4">
                <Shield className="w-5 h-5 text-muted-foreground" />
                <span className="font-semibold">Safety & Verification</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
          </div>

          <div className="pt-4">
            <Button variant="ghost" className="w-full text-destructive hover:text-destructive hover:bg-destructive/10" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
