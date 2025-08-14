'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Heart, Sparkles, Users, MessageSquare } from 'lucide-react';
import { signInWithGoogle, signInWithApple, signUpWithEmail, signInWithEmail } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Heart className="w-8 h-8 text-primary" />
      <h1 className="font-headline text-4xl font-bold text-primary">
        Embr
      </h1>
    </div>
  );
}

function AuthModal({ onSuccessfulAuth }: { onSuccessfulAuth: (action: 'signin' | 'signup') => void }) {
    const { toast } = useToast();
    const [signInEmail, setSignInEmail] = useState('');
    const [signInPassword, setSignInPassword] = useState('');
    const [signUpEmail, setSignUpEmail] = useState('');
    const [signUpPassword, setSignUpPassword] = useState('');

    const handleSocialLogin = async (provider: 'google' | 'apple') => {
        const user = provider === 'google' ? await signInWithGoogle() : await signInWithApple();
        if (user) {
            onSuccessfulAuth('signup');
        } else {
            toast({
                title: 'Error',
                description: `Failed to sign in with ${provider}.`,
                variant: 'destructive',
            });
        }
    }

    const handleEmailSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        const user = await signUpWithEmail(signUpEmail, signUpPassword);
        if (user) {
            onSuccessfulAuth('signup');
        } else {
             toast({
                title: 'Error',
                description: 'Failed to sign up. The email might already be in use.',
                variant: 'destructive',
            });
        }
    }

    const handleEmailSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        const user = await signInWithEmail(signInEmail, signInPassword);
        if (user) {
            onSuccessfulAuth('signin');
        } else {
            toast({
                title: 'Error',
                description: 'Failed to sign in. Please check your credentials.',
                variant: 'destructive',
            });
        }
    }

  return (
    <DialogContent className="max-w-md">
        <Card className="shadow-none border-none">
          <CardHeader>
            <Tabs defaultValue="signup" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="signin">Sign In</TabsTrigger>
                <TabsTrigger value="signup">Join Embr</TabsTrigger>
              </TabsList>
              <TabsContent value="signin">
                <Card className="border-none shadow-none">
                  <CardHeader className="text-center px-0">
                    <CardTitle>Welcome Back</CardTitle>
                    <CardDescription>
                      Continue your journey with Embr.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 px-0">
                    <form onSubmit={handleEmailSignIn} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="email-in">Email</Label>
                          <Input id="email-in" type="email" placeholder="you@example.com" value={signInEmail} onChange={e => setSignInEmail(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="password-in">Password</Label>
                          <Input id="password-in" type="password" value={signInPassword} onChange={e => setSignInPassword(e.target.value)} />
                        </div>
                        <Button className="w-full" type="submit">Sign In</Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="signup">
                <Card className="border-none shadow-none">
                  <CardHeader className="text-center px-0">
                    <CardTitle>Create Account</CardTitle>
                    <CardDescription>
                      Begin your journey with Embr today.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 px-0">
                     <form onSubmit={handleEmailSignUp} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email-up">Email</Label>
                            <Input id="email-up" type="email" placeholder="you@example.com" value={signUpEmail} onChange={e => setSignUpEmail(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password-up">Password</Label>
                            <Input id="password-up" type="password" value={signUpPassword} onChange={e => setSignUpPassword(e.target.value)} />
                        </div>
                        <Button className="w-full" type="submit">Sign Up with Email</Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </CardHeader>
          <CardContent className="pt-0">
             <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                    Or continue with
                    </span>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" onClick={() => handleSocialLogin('google')}>Google</Button>
                <Button variant="outline" onClick={() => handleSocialLogin('apple')}>Apple</Button>
            </div>
          </CardContent>
        </Card>
    </DialogContent>
  )
}

function GlowingHeartsBackground() {
  const [hearts, setHearts] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const generatedHearts = Array.from({ length: 20 }).map((_, i) => {
      const style = {
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 20}s`,
        width: `${Math.random() * 40 + 10}px`,
        height: `${Math.random() * 40 + 10}px`,
      };
      return <div key={i} className="heart" style={style}></div>;
    });
    setHearts(generatedHearts);
  }, []); // Empty dependency array ensures this runs only once on the client after mount

  return <div className="glowing-hearts">{hearts}</div>;
}


export default function LandingPage() {
    const router = useRouter();

    const handleSuccessfulAuth = (action: 'signin' | 'signup') => {
        if (action === 'signin') {
            router.push('/dashboard');
        } else {
            router.push('/onboarding');
        }
    };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-background via-purple-100 to-pink-100">
        <GlowingHeartsBackground />
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center p-4">
        
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute top-4 left-4"
        >
            <Logo />
        </motion.header>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl"
        >
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-gray-800">
            Where Sparks Become Stories
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto">
            Meet people who feel like they’ve always been part of your story — because real connection doesn’t happen by chance.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <Dialog>
            <DialogTrigger asChild>
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-lg transform hover:scale-105 transition-transform">
                    🔥 Join Embr
                </Button>
            </DialogTrigger>
            <AuthModal onSuccessfulAuth={handleSuccessfulAuth} />
          </Dialog>
          <Button size="lg" variant="outline" className="bg-white/50 backdrop-blur-sm">
            ✨ See How It Works
          </Button>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-4 text-sm text-muted-foreground"
        >
          No swiping fatigue. No endless scrolling. Just meaningful matches.
        </motion.p>
        
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-24 w-full"
        >
             <div className="text-center mb-8">
                 <p className="text-muted-foreground">Trusted by thousands who found their spark.</p>
                 <div className="flex justify-center -space-x-4 mt-4">
                     <Image className="w-12 h-12 rounded-full border-2 border-white" src="https://placehold.co/100x100.png" alt="User 1" width={100} height={100} data-ai-hint="person" />
                     <Image className="w-12 h-12 rounded-full border-2 border-white" src="https://placehold.co/100x100.png" alt="User 2" width={100} height={100} data-ai-hint="person" />
                     <Image className="w-12 h-12 rounded-full border-2 border-white" src="https://placehold.co/100x100.png" alt="User 3" width={100} height={100} data-ai-hint="person" />
                     <Image className="w-12 h-12 rounded-full border-2 border-white" src="https://placehold.co/100x100.png" alt="User 4" width={100} height={100} data-ai-hint="person" />
                 </div>
             </div>
        </motion.div>
      </div>
    </div>
  );
}
