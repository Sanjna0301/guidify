
"use client";

import { createContext, useContext, useEffect, useState } from 'react';
import { Button } from './button';
import { Sun, Moon, Palette, Check } from 'lucide-react';
import { DropdownMenuLabel, DropdownMenuSeparator } from './dropdown-menu';

const THEME_COLORS = [
    { name: 'Vibrant Blue', hsl: '217 91% 60%' },
    { name: 'Magenta Pop', hsl: '320 85% 55%' },
    { name: 'Lime Green', hsl: '142 76% 47%' },
    { name: 'Sunny Orange', hsl: '35 96% 57%' },
    { name: 'Cool Violet', hsl: '262 85% 60%' },
];

type ThemeProviderState = {
  theme: string;
  setTheme: (theme: string) => void;
  activeColor: string | null;
  setActiveColor: (colorName: string) => void;
};

const ThemeProviderContext = createContext<ThemeProviderState | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<string>('light');
  const [activeColor, setActiveColorState] = useState<string | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const savedColorName = localStorage.getItem('theme_color_name') || THEME_COLORS[0].name;
    
    setThemeState(savedTheme);
    setActiveColorState(savedColorName);

    const root = document.documentElement;
    root.classList.toggle('dark', savedTheme === 'dark');

    const color = THEME_COLORS.find(c => c.name === savedColorName) || THEME_COLORS[0];
    root.style.setProperty('--primary-hsl', color.hsl);
    const primaryForeground = color.name === 'Lime Green' || color.name === 'Sunny Orange' ? '224 71.4% 4.1%' : '210 40% 98%';
    root.style.setProperty('--primary-foreground-hsl', primaryForeground);
  }, []);

  const setTheme = (newTheme: string) => {
    localStorage.setItem('theme', newTheme);
    setThemeState(newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };
  
  const setActiveColor = (colorName: string) => {
     localStorage.setItem('theme_color_name', colorName);
     setActiveColorState(colorName);
     const color = THEME_COLORS.find(c => c.name === colorName) || THEME_COLORS[0];
     const root = document.documentElement;
     root.style.setProperty('--primary-hsl', color.hsl);
     const primaryForeground = color.name === 'Lime Green' || color.name === 'Sunny Orange' ? '224 71.4% 4.1%' : '210 40% 98%';
     root.style.setProperty('--primary-foreground-hsl', primaryForeground);
  }

  return (
    <ThemeProviderContext.Provider value={{ theme, setTheme, activeColor, setActiveColor }}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};


export function ThemeToggle() {
    const { theme, setTheme } = useTheme();

    if (!theme) return null;

    return (
        <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label="Toggle theme">
            <Sun className="h-6 w-6 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-6 w-6 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    );
}


export function ThemeCustomizer() {
    const { activeColor, setActiveColor } = useTheme();
    
    const handleColorChange = (color: typeof THEME_COLORS[0]) => {
      setActiveColor(color.name);
    }
    
    if (!activeColor) return null;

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
