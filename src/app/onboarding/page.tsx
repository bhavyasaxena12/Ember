'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Camera, PartyPopper, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { quizQuestions } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { BackgroundScenery } from '@/components/layout/hearts-background';

const totalSteps = 4;

type QuizAnswers = Record<string, 'Yes' | 'No' | 'Maybe'>;

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [photos, setPhotos] = useState<(string | null)[]>([null, null, null, null]);
  const [age, setAge] = useState('');
  const [ageError, setAgeError] = useState<string | null>(null);
  const [photoUploading, setPhotoUploading] = useState<boolean[]>([false, false, false, false]);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswers>({});
  const [faceDetector, setFaceDetector] = useState<FaceDetector | null>(null);


  const { toast } = useToast();
  const fileInputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  useEffect(() => {
    if ('FaceDetector' in window) {
      // @ts-ignore
      const detector = new FaceDetector({ fastMode: true });
      setFaceDetector(detector);
    } else {
      console.warn('Face Detection API is not supported in this browser.');
      toast({
        variant: 'destructive',
        title: 'Browser Not Supported',
        description: 'Face detection is not available, but you can still upload photos.',
      });
    }
  }, [toast]);


  const progress = (step / totalSteps) * 100;

  const nextStep = () => {
    if (step === 1) {
      if (parseInt(age) < 18) {
        setAgeError('You must be at least 18 years old to join.');
        return;
      }
      setAgeError(null);
    }
    setStep((s) => Math.min(s + 1, totalSteps));
  }
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      
      setPhotoUploading(prev => {
        const newUploading = [...prev];
        newUploading[index] = true;
        return newUploading;
      });

      try {
        const imageBitmap = await createImageBitmap(file);

        let hasFace = false;
        if (faceDetector) {
          const faces = await faceDetector.detect(imageBitmap);
          if (faces.length > 0) {
            hasFace = true;
          }
        } else {
          // If FaceDetector is not supported, we'll optimistically allow the upload.
          hasFace = true;
        }

        if (hasFace) {
          reader.onloadend = () => {
            const dataUri = reader.result as string;
            setPhotos(prevPhotos => {
              const newPhotos = [...prevPhotos];
              newPhotos[index] = dataUri;
              return newPhotos;
            });
            toast({
                title: 'Success!',
                description: 'Photo uploaded.',
            });
          };
          reader.readAsDataURL(file);
        } else {
          toast({
            variant: 'destructive',
            title: 'Upload Failed',
            description: 'No face was detected in the photo. Please try another one.',
          });
        }
      } catch (error) {
        console.error("Face detection error:", error);
        toast({
          variant: 'destructive',
          title: 'Upload Error',
          description: 'Could not process the image. Please try another one.',
        });
      } finally {
         setPhotoUploading(prev => {
            const newUploading = [...prev];
            newUploading[index] = false;
            return newUploading;
        });
      }
    }
  };

  const triggerFileInput = (index: number) => {
    if(photoUploading[index]) return; // Don't allow click while uploading
    fileInputRefs[index].current?.click();
  };

  const handleQuizChange = (questionId: string, value: 'Yes' | 'No' | 'Maybe') => {
    setQuizAnswers(prev => ({ ...prev, [questionId]: value }));
  };


  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-black p-4">
      <BackgroundScenery />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg z-10"
      >
        <Card className="shadow-xl rounded-2xl bg-card/80 backdrop-blur-lg border-white/10">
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
              {step === 2 && 'Your browser will verify your photos to ensure they contain a face.'}
              {step === 3 && 'Let your personality shine.'}
              {step === 4 && 'This 10-minute quiz is key to finding your perfect companion. Your answers help us curate the best matches for you!'}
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
                  <Input id="age" type="number" placeholder="25" value={age} onChange={e => {
                      setAge(e.target.value);
                      if (ageError) setAgeError(null);
                  }}/>
                  {ageError && <p className="text-sm text-destructive">{ageError}</p>}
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
                  <div key={i} className="relative aspect-square bg-muted rounded-lg flex items-center justify-center cursor-pointer hover:bg-border transition-all" onClick={() => triggerFileInput(i)}>
                    {photo ? (
                      <Image src={photo} alt={`Uploaded photo ${i + 1}`} layout="fill" objectFit="cover" className="rounded-lg" />
                    ) : (
                      photoUploading[i] ? (
                          <Loader2 className="w-8 h-8 text-muted-foreground animate-spin"/>
                      ) : (
                         <Camera className="w-8 h-8 text-muted-foreground" />
                      )
                    )}
                     <input
                      type="file"
                      ref={fileInputRefs[i]}
                      onChange={(e) => handlePhotoUpload(e, i)}
                      className="hidden"
                      accept="image/*"
                      disabled={photoUploading[i]}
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
             <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
                {quizQuestions.map((q) => (
                    <div key={q.id}>
                        <Label className="font-semibold">{q.text}</Label>
                        <RadioGroup 
                            className="flex justify-around mt-2" 
                            value={quizAnswers[q.id]}
                            onValueChange={(value: 'Yes' | 'No' | 'Maybe') => handleQuizChange(q.id, value)}
                        >
                            {['Yes', 'Maybe', 'No'].map(opt => (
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

        <div className="flex justify-between mt-6">
            <Button variant="outline" onClick={prevStep} disabled={step === 1}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            {step < totalSteps ? (
                <Button onClick={nextStep}>
                    Next <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            ) : (
                 <Link href="/dashboard">
                    <Button size="lg" className="bg-gradient-to-r from-red-500 via-fuchsia-600 to-purple-700 text-white font-bold shadow-lg hover:shadow-fuchsia-500/40 transition-shadow">
                        Finish & Find Your Connection <PartyPopper className="ml-2 h-5 w-5" />
                    </Button>
                </Link>
            )}
        </div>
      </motion.div>
    </div>
  );
}
