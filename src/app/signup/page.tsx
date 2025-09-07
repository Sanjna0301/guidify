
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { User, Mail, Lock, GraduationCap, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/ui/logo';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { gradeLevels } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

export default function SignupPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gradeLevel, setGradeLevel] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gradeLevel) {
        toast({
            variant: "destructive",
            title: "Validation Error",
            description: "Please select your grade level.",
        });
        return;
    }
    setIsLoading(true);
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        await updateProfile(user, {
            displayName: fullName,
        });
        
        // In a real app, you would also save the gradeLevel to a database like Firestore
        // associated with the user's UID (user.uid).

        toast({
            title: "Account Created!",
            description: "Welcome to Guidify! You are now being redirected.",
        });

        router.push('/dashboard');

    } catch (error: any) {
        let errorMessage = "An unknown error occurred.";
        if (error.code === 'auth/email-already-in-use') {
            errorMessage = "This email is already registered. Please login instead.";
        } else if (error.code === 'auth/weak-password') {
            errorMessage = "The password is too weak. Please choose a stronger password.";
        }
        toast({
            variant: "destructive",
            title: "Sign-up Failed",
            description: errorMessage,
        });
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen w-full flex-col lg:flex-row bg-background">
      <div className="flex flex-1 items-center justify-center p-6 lg:p-8">
         <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full max-w-md"
          >
          <Card className="shadow-2xl lg:shadow-none lg:border-none lg:bg-transparent">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold">Create an Account</CardTitle>
              <CardDescription>Join Guidify and start your journey today.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={handleSignUp}>
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        id="fullName" 
                        type="text" 
                        placeholder="Ananya Sharma" 
                        className="pl-10" 
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                    />
                  </div>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        id="email" 
                        type="email" 
                        placeholder="name@example.com" 
                        className="pl-10" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                    <Label>Class / Grade Level</Label>
                     <div className="relative">
                        <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Select onValueChange={setGradeLevel} value={gradeLevel}>
                            <SelectTrigger className="pl-10">
                            <SelectValue placeholder="Select your grade level" />
                            </SelectTrigger>
                            <SelectContent>
                                {gradeLevels.map((s) => (
                                <SelectItem key={s} value={s}>
                                    {s}
                                </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        id="password" 
                        type="password" 
                        placeholder="••••••••" 
                        className="pl-10" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full text-lg" size="lg" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Sign Up"}
                </Button>
              </form>
              <div className="mt-6 text-center text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link href="/login" className="font-semibold text-primary hover:underline">
                  Sign in
                </Link>
              </div>
            </CardContent>
          </Card>
          </motion.div>
      </div>
       <div className="relative hidden flex-1 items-center justify-center bg-gradient-to-br from-blue-100 via-teal-50 to-purple-100 dark:from-blue-900/20 dark:via-teal-900/10 dark:to-purple-900/20 p-10 text-primary-foreground lg:flex">
             <div className="relative z-10 flex flex-col items-center text-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Logo />
                </motion.div>
                <h1 className="mt-6 text-4xl font-bold text-foreground">Your Future Awaits</h1>
                <p className="mt-2 max-w-sm text-foreground/80">
                    Discover your path, connect with mentors, and achieve your academic goals with Guidify.
                </p>
            </div>
        </div>
    </div>
  );
}
