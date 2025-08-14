
'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Camera, PartyPopper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { quizQuestions } from '@/lib/mock-data';

const totalSteps = 4;

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [photos, setPhotos] = useState<(string | null)[]>([null, null, null, null]);
  const fileInputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const progress = (step / totalSteps) * 100;

  const nextStep = () => setStep((s) => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos(prevPhotos => {
          const newPhotos = [...prevPhotos];
          newPhotos[index] = reader.result as string;
          return newPhotos;
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = (index: number) => {
    fileInputRefs[index].current?.click();
  };


  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-lg">
        <Card className="shadow-xl rounded-2xl">
          <CardHeader>
            <Progress value={progress} className="w-full mb-4" />
            <CardTitle className="font-headline text-3xl">
              {step === 1 && 'Tell Us About Yourself'}
              {step === 2 && 'Upload Your Best Photos'}
              {step === 3 && 'Write Your Bio'}
              {step === 4 && 'Compatibility Quiz'}
            </CardTitle>
            <CardDescription>
              {step === 1 && 'Let\'s start with the basics.'}
              {step === 2 && 'First impressions matter!'}
              {step === 3 && 'Let your personality shine.'}
              {step === 4 && 'Answer a few questions to find your vibe.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === 1 && (
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">First Name</Label>
                  <Input id="name" placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input id="age" type="number" placeholder="25" />
                </div>
                <div className="space-y-2">
                  <Label>Gender</Label>
                  <RadioGroup defaultValue="male" className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="male" id="male" />
                      <Label htmlFor="male">Male</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="female" id="female" />
                      <Label htmlFor="female">Female</Label>
                    </div>
                     <div className="flex items-center space-x-2">
                      <RadioGroupItem value="other" id="other" />
                      <Label htmlFor="other">Other</Label>
                    </div>
                  </RadioGroup>
                </div>
              </form>
            )}
            {step === 2 && (
              <div className="grid grid-cols-2 gap-4">
                {photos.map((photo, i) => (
                  <div key={i} className="relative aspect-square bg-muted rounded-lg flex items-center justify-center cursor-pointer hover:bg-border" onClick={() => triggerFileInput(i)}>
                    {photo ? (
                      <Image src={photo} alt={`Uploaded photo ${i + 1}`} layout="fill" objectFit="cover" className="rounded-lg" />
                    ) : (
                      <Camera className="w-8 h-8 text-muted-foreground" />
                    )}
                     <input
                      type="file"
                      ref={fileInputRefs[i]}
                      onChange={(e) => handlePhotoUpload(e, i)}
                      className="hidden"
                      accept="image/*"
                    />
                  </div>
                ))}
              </div>
            )}
            {step === 3 && (
              <div className="space-y-2">
                <Label htmlFor="bio">Your Bio</Label>
                <Textarea id="bio" placeholder="Tell us something interesting..." rows={6} />
              </div>
            )}
            {step === 4 && (
              <div className="space-y-6">
                {quizQuestions.slice(0, 3).map((q) => (
                  <div key={q.id} className="space-y-3">
                    <Label>{q.text}</Label>
                    <RadioGroup>
                      {q.options.map((opt) => (
                        <div key={opt} className="flex items-center space-x-2">
                          <RadioGroupItem value={opt} id={`${q.id}-${opt}`} />
                          <Label htmlFor={`${q.id}-${opt}`} className="font-normal">{opt}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {step < totalSteps && (
          <div className="flex justify-between mt-6">
            <Button variant="outline" onClick={prevStep} disabled={step === 1}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            <Button onClick={nextStep}>
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}
        
        {step === totalSteps && (
          <div className="mt-6 text-center">
             <Link href="/dashboard">
                <Button size="lg" className="w-full">
                Finish & Find Your Vibe <PartyPopper className="ml-2 h-5 w-5" />
                </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
