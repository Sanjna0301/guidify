
'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState, useEffect } from "react";
import {
  Compass,
  GraduationCap,
  Map,
  BookOpen,
  CalendarDays,
  Menu,
  User,
  LogOut,
  ChevronDown,
  Layers,
  Users,
  UsersRound,
  Sparkles,
  School,
  Sun,
  Moon,
  Palette,
  Check,
  CalendarCheck,
  Bot,
} from "lucide-react";
import { motion, AnimatePresence } from 'framer-motion';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { AiTutor } from "@/components/ai-tutor";

const navigationItems = [
  { href: "/dashboard", icon: Compass, label: "Dashboard" },
  { href: "/dashboard/recommendations", icon: GraduationCap, label: "Recommendations" },
  { href: "/dashboard/career-paths", icon: Map, label: "Career Paths" },
  { href: "/dashboard/colleges", icon: School, label: "Colleges" },
  { href: "/dashboard/roadmap", icon: CalendarCheck, label: "Roadmap" },
  { href: "/dashboard/study-materials", icon: BookOpen, label: "Study Materials" },
  { href: "/dashboard/flashcards", icon: Layers, label: "Flashcards" },
  { href: "/dashboard/mentors", icon: Users, label: "Mentors" },
  { href: "/dashboard/study-buddies", icon: UsersRound, label: "Study Buddies" },
  { href: "/dashboard/profile", icon: User, label: "Profile" },
];

const premiumItem = { href: "/dashboard/premium", icon: Sparkles, label: "Go Premium" };


function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navigationItems.filter(item => item.href !== '/dashboard/profile').map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)} tooltip={item.label}>
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton 
                  asChild 
                  isActive={pathname === premiumItem.href} 
                  tooltip={premiumItem.label} 
                  className="bg-primary/10 text-primary border border-primary/20 shadow-sm hover:bg-primary/20 relative overflow-hidden"
                >
                    <Link href={premiumItem.href}>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-[shimmer_2s_infinite]"/>
                        <premiumItem.icon />
                        <span>{premiumItem.label}</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenuButton asChild>
            <Link href="/">
                <LogOut />
                <span>Logout</span>
            </Link>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}

const THEME_COLORS = [
    { name: 'Vibrant Blue', hsl: '217 91% 60%' },
    { name: 'Magenta Pop', hsl: '320 85% 55%' },
    { name: 'Lime Green', hsl: '142 76% 47%' },
    { name: 'Sunny Orange', hsl: '35 96% 57%' },
    { name: 'Cool Violet', hsl: '262 85% 60%' },
];

function ThemeCustomizer() {
    const [activeColor, setActiveColor] = useState<string | null>(null);

    useEffect(() => {
        const savedColorName = localStorage.getItem('theme_color_name') || THEME_COLORS[0].name;
        setActiveColor(savedColorName);
    }, []);

    const handleColorChange = (color: typeof THEME_COLORS[0]) => {
        const root = document.documentElement;
        setActiveColor(color.name);
        localStorage.setItem('theme_color_name', color.name);
        root.style.setProperty('--primary-hsl', color.hsl);
        const primaryForeground = color.name === 'Lime Green' || color.name === 'Sunny Orange' ? '224 71.4% 4.1%' : '210 40% 98%';
        root.style.setProperty('--primary-foreground-hsl', primaryForeground);
    }

    if (!activeColor) {
        return null;
    }

    return (
        <div>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="flex items-center gap-2"><Palette className="h-4 w-4" /> Theme Color</DropdownMenuLabel>
            <div className="grid grid-cols-5 gap-2 px-2 py-1.5">
                {THEME_COLORS.map(color => (
                     <button
                        key={color.name}
                        onClick={() => handleColorChange(color)}
                        className="h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 flex items-center justify-center"
                        style={{ 
                            backgroundColor: `hsl(${color.hsl})`, 
                            borderColor: activeColor === color.name ? `hsl(${color.hsl})` : 'transparent' 
                        }}
                        aria-label={`Select ${color.name} theme`}
                    >
                         {activeColor === color.name && <Check className="h-4 w-4" style={{color: `hsl(${color.name === 'Lime Green' || color.name === 'Sunny Orange' ? '224 71.4% 4.1%' : '210 40% 98%'})`}} />}
                    </button>
                ))}
            </div>
        </div>
    )
}


function ThemeToggle() {
    const [theme, setTheme] = useState<string | null>(null);

    useEffect(() => {
        const root = document.documentElement;
        const savedTheme = localStorage.getItem('theme') || 'light';
        
        if (theme === null) {
            setTheme(savedTheme);
        }
        root.classList.toggle('dark', savedTheme === 'dark');

        const savedColorName = localStorage.getItem('theme_color_name') || THEME_COLORS[0].name;
        const color = THEME_COLORS.find(c => c.name === savedColorName) || THEME_COLORS[0];
        root.style.setProperty('--primary-hsl', color.hsl);
        const primaryForeground = color.name === 'Lime Green' || color.name === 'Sunny Orange' ? '224 71.4% 4.1%' : '210 40% 98%';
        root.style.setProperty('--primary-foreground-hsl', primaryForeground);
    }, [theme]);


    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    };
    
    if (theme === null) {
      return null;
    }

    return (
        <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
            <Sun className="h-6 w-6 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-6 w-6 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    );
}

function AppHeader() {
  const { toggleSidebar } = useSidebar();
  const pathname = usePathname();
  const currentNavItem = [...navigationItems, premiumItem].find(item => pathname.startsWith(item.href));
  const pageTitle = currentNavItem ? currentNavItem.label : "Dashboard";

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={toggleSidebar}
        >
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Sidebar</span>
        </Button>
         <h1 className="text-xl font-semibold tracking-tight">{pageTitle}</h1>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Avatar className="h-10 w-10 border-2 border-primary/50">
                <AvatarImage src="https://picsum.photos/100/100" alt="User Avatar" />
                <AvatarFallback>U</AvatarFallback>
                </Avatar>
            </motion.button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
                <p>Signed in as</p>
                <p className="font-medium">student@guidify.com</p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard/profile">
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </Link>
            </DropdownMenuItem>
            <ThemeCustomizer />
            <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                <Link href="/">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                </Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
       </div>
    </header>
  );
}

function FloatingTutorButton() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button
                    className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-2xl z-50"
                    size="icon"
                >
                    <Bot className="h-8 w-8" />
                    <span className="sr-only">Open AI Tutor</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl h-[80vh] flex flex-col p-0">
                <DialogHeader className="p-6 pb-2">
                    <DialogTitle className="text-2xl flex items-center gap-2">
                        <Sparkles className="h-6 w-6 text-primary" />
                        AI Tutor
                    </DialogTitle>
                    <DialogDescription>
                        Ask me anything about your studies! I can help with homework, explain concepts, and more.
                    </DialogDescription>
                </DialogHeader>
                <AiTutor isDialog />
            </DialogContent>
        </Dialog>
    );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
           <AnimatePresence mode="wait">
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
        </main>
        <FloatingTutorButton />
      </SidebarInset>
    </SidebarProvider>
  );
}
