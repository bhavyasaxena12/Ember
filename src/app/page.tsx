'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Heart, Sparkles, Users, MessageSquare } from 'lucide-react';
import { signInWithGoogle, signInWithApple, signUpWithEmail, signInWithEmail } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import Image from 'next/image';

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <Heart className="w-10 h-10 text-rose-300" />
      <h1 className="font-headline text-5xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-rose-200 to-rose-400">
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
    <DialogContent className="max-w-md bg-black/50 backdrop-blur-md border-rose-200/20 text-white">
        <DialogHeader>
            <DialogTitle className="sr-only">Authentication</DialogTitle>
        </DialogHeader>
        <Card className="shadow-none border-none bg-transparent">
          <CardHeader>
            <Tabs defaultValue="signup" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-white/10 text-neutral-300">
                <TabsTrigger value="signin" className="data-[state=active]:bg-gradient-to-r from-fuchsia-600 to-purple-700 data-[state=active]:text-white data-[state=active]:shadow-lg">Sign In</TabsTrigger>
                <TabsTrigger value="signup" className="data-[state=active]:bg-gradient-to-r from-fuchsia-600 to-purple-700 data-[state=active]:text-white data-[state=active]:shadow-lg">Join Embr</TabsTrigger>
              </TabsList>
              <TabsContent value="signin">
                <Card className="border-none shadow-none bg-transparent">
                  <CardHeader className="text-center px-0">
                    <CardTitle className="text-rose-100 font-headline">Welcome Back</CardTitle>
                    <CardDescription className="text-rose-200/70">
                      Continue your journey with Embr.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 px-0">
                    <form onSubmit={handleEmailSignIn} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="email-in" className="text-rose-200/80">Email</Label>
                          <Input id="email-in" type="email" placeholder="you@example.com" value={signInEmail} onChange={e => setSignInEmail(e.target.value)} className="bg-white/5 border-rose-200/20 text-white placeholder:text-neutral-400 focus:ring-fuchsia-500" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="password-in" className="text-rose-200/80">Password</Label>
                          <Input id="password-in" type="password" value={signInPassword} onChange={e => setSignInPassword(e.target.value)} className="bg-white/5 border-rose-200/20 text-white placeholder:text-neutral-400 focus:ring-fuchsia-500" />
                        </div>
                        <Button className="w-full bg-gradient-to-r from-fuchsia-600 to-purple-700 text-white font-bold shadow-lg hover:shadow-fuchsia-500/40 transition-shadow">Sign In</Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="signup">
                <Card className="border-none shadow-none bg-transparent">
                  <CardHeader className="text-center px-0">
                    <CardTitle className="text-rose-100 font-headline">Create Account</CardTitle>
                    <CardDescription className="text-rose-200/70">
                      Begin your journey with Embr today.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 px-0">
                     <form onSubmit={handleEmailSignUp} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email-up" className="text-rose-200/80">Email</Label>
                            <Input id="email-up" type="email" placeholder="you@example.com" value={signUpEmail} onChange={e => setSignUpEmail(e.target.value)} className="bg-white/5 border-rose-200/20 text-white placeholder:text-neutral-400 focus:ring-fuchsia-500"/>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password-up" className="text-rose-200/80">Password</Label>
                            <Input id="password-up" type="password" value={signUpPassword} onChange={e => setSignUpPassword(e.target.value)} className="bg-white/5 border-rose-200/20 text-white placeholder:text-neutral-400 focus:ring-fuchsia-500"/>
                        </div>
                        <Button className="w-full bg-gradient-to-r from-fuchsia-600 to-purple-700 text-white font-bold shadow-lg hover:shadow-fuchsia-500/40 transition-shadow" type="submit">Sign Up</Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </CardHeader>
          <CardContent className="pt-0">
             <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-rose-200/20" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-black/50 px-2 text-neutral-400">
                    Or continue with
                    </span>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" onClick={() => handleSocialLogin('google')} className="bg-white/5 border-rose-200/20 text-white hover:bg-white/10 hover:text-white">Google</Button>
                <Button variant="outline" onClick={() => handleSocialLogin('apple')} className="bg-white/5 border-rose-200/20 text-white hover:bg-white/10 hover:text-white">Apple</Button>
            </div>
          </CardContent>
        </Card>
    </DialogContent>
  )
}

function HeartsBackground() {
  const [hearts, setHearts] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const generatedHearts = Array.from({ length: 25 }).map((_, i) => {
      const size = Math.random() * 25 + 10;
      const isRed = Math.random() > 0.3;
      const style = {
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 20}s`,
        animationDuration: `${Math.random() * 15 + 10}s`,
        width: `${size}px`,
        height: `${size}px`,
        '--glow-color': isRed ? 'rgba(255, 82, 82, 0.5)' : 'rgba(255, 192, 203, 0.5)',
        '--heart-color': isRed ? 'rgba(255, 82, 82, 0.6)' : 'rgba(218, 112, 123, 0.6)',
      } as React.CSSProperties;
      return <div key={i} className="heart" style={style}></div>;
    });
    setHearts(generatedHearts);
  }, []);

  return <div className="hearts-background">{hearts}</div>;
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
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/80 to-fuchsia-950/60 mix-blend-multiply z-1"></div>
      <div 
        className="absolute inset-0 z-0 opacity-30" 
        style={{
          backgroundImage: 'radial-gradient(circle at 80% 20%, hsl(330, 80%, 30%), transparent 50%), radial-gradient(circle at 20% 80%, hsl(280, 70%, 40%), transparent 50%)'
        }}
      />
      <HeartsBackground />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center p-4">
        
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
            <Logo />
        </motion.header>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-3xl"
        >
          <h1 className="font-headline text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-rose-200 tracking-wide">
            Where Sparks Become Stories
          </h1>
          <p className="mt-6 text-lg md:text-xl text-rose-100/70 max-w-2xl mx-auto tracking-wider">
            Meet people who feel like they’ve always been part of your story — because real connection doesn’t happen by chance.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <Dialog>
            <DialogTrigger asChild>
                <Button 
                  size="lg" 
                  className="font-bold text-lg text-white bg-gradient-to-r from-red-500 via-fuchsia-600 to-purple-700 rounded-full shadow-lg shadow-fuchsia-800/20 transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-fuchsia-500/40 hover:scale-105"
                >
                    🔥 Join Embr
                </Button>
            </DialogTrigger>
            <AuthModal onSuccessfulAuth={handleSuccessfulAuth} />
          </Dialog>
          <Button size="lg" variant="outline" className="text-rose-100/80 border-rose-100/20 bg-black/20 backdrop-blur-sm rounded-full hover:bg-white/10 hover:text-white hover:border-rose-100/40 transition-colors">
            ✨ See How It Works
          </Button>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-6 text-sm text-rose-100/50 tracking-wide"
        >
          No swiping fatigue. No endless scrolling. Just meaningful matches.
        </motion.p>
        
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-24 w-full"
        >
             <div className="text-center mb-8">
                 <p className="text-rose-100/50 tracking-wide">Trusted by thousands who found their spark.</p>
                 <div className="flex justify-center -space-x-4 mt-4">
                     <Image className="w-12 h-12 rounded-full border-2 border-black/50" src="https://placehold.co/100x100.png" alt="User 1" width={100} height={100} data-ai-hint="person" />
                     <Image className="w-12 h-12 rounded-full border-2 border-black/50" src="https://placehold.co/100x100.png" alt="User 2" width={100} height={100} data-ai-hint="person" />
                     <Image className="w-12 h-12 rounded-full border-2 border-black/50" src="https://placehold.co/100x100.png" alt="User 3" width={100} height={100} data-ai-hint="person" />
                     <Image className="w-12 h-12 rounded-full border-2 border-black/50" src="https://placehold.co/100x100.png" alt="User 4" width={100} height={100} data-ai-hint="person" />
                 </div>
             </div>
        </motion.div>
      </div>
    </div>
  );
}
