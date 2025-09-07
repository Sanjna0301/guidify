
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { User, Mail, Lock, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/ui/logo';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { gradeLevels } from '@/lib/data';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen w-full flex-col lg:flex-row">
      <div className="flex flex-1 items-center justify-center p-6 lg:p-8">
         <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full max-w-md"
          >
          <Card className="shadow-2xl lg:shadow-none lg:border-none">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold">Create an Account</CardTitle>
              <CardDescription>Join Guidify and start your journey today.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input id="fullName" type="text" placeholder="Ananya Sharma" className="pl-10" />
                  </div>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="name@example.com" className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                    <Label>Class / Grade Level</Label>
                     <div className="relative">
                        <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Select>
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
                    <Input id="password" type="password" placeholder="••••••••" className="pl-10" />
                  </div>
                </div>
                <Button type="submit" className="w-full text-lg" size="lg" asChild>
                    <Link href="/dashboard">
                        Sign Up
                    </Link>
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
       <div className="relative hidden flex-1 items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5 p-10 text-primary-foreground lg:flex">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute inset-0 z-0"
            >
              <Image
                src="https://picsum.photos/1200/1800"
                alt="Students studying"
                fill
                className="object-cover opacity-10"
                data-ai-hint="students learning"
              />
            </motion.div>
             <div className="relative z-10 flex flex-col items-center text-center">
                <Logo />
                <h1 className="mt-6 text-4xl font-bold text-foreground">Your Future Awaits</h1>
                <p className="mt-2 max-w-sm text-foreground/80">
                    Discover your path, connect with mentors, and achieve your academic goals with Guidify.
                </p>
            </div>
        </div>
    </div>
  );
}
