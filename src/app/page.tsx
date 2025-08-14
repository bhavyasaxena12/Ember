'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart } from 'lucide-react';
import { signInWithGoogle, signInWithApple, signUpWithEmail, signInWithEmail } from '@/lib/auth';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Heart className="w-10 h-10 text-primary" />
      <h1 className="font-headline text-5xl font-bold text-primary">
        Embr
      </h1>
    </div>
  );
}

export default function LandingPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [signInEmail, setSignInEmail] = useState('');
    const [signInPassword, setSignInPassword] = useState('');
    const [signUpEmail, setSignUpEmail] = useState('');
    const [signUpPassword, setSignUpPassword] = useState('');

    const handleSocialLogin = async (provider: 'google' | 'apple') => {
        const user = provider === 'google' ? await signInWithGoogle() : await signInWithApple();
        if (user) {
            router.push('/onboarding');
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
            router.push('/onboarding');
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
            router.push('/dashboard');
        } else {
            toast({
                title: 'Error',
                description: 'Failed to sign in. Please check your credentials.',
                variant: 'destructive',
            });
        }
    }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-background">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md mx-auto"
      >
        <div className="text-center mb-8">
          <Logo />
          <p className="text-muted-foreground mt-2 text-lg">
            Curated connections, designed for you.
          </p>
        </div>

        <Card className="shadow-2xl rounded-2xl">
          <CardHeader>
            <Tabs defaultValue="signin" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="signin">Sign In</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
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
                        <Button className="w-full" type="submit">Sign Up</Button>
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
      </motion.div>
    </div>
  );
}
