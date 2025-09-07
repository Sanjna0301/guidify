
"use client";

import { createContext, useContext, useEffect, useState } from 'react';
import { Button } from './button';
import { Sun, Moon, Palette, Check } from 'lucide-react';
import { DropdownMenuLabel, DropdownMenuSeparator } from './dropdown-menu';

const THEME_COLORS = [
    { name: 'Vibrant Blue', hsl: '217 91% 60%', gradient: { from: 'hsl(217, 91%, 60%)', via: 'hsl(190, 80%, 55%)', to: 'hsl(262, 85%, 60%)' } },
    { name: 'Magenta Pop', hsl: '320 85% 55%', gradient: { from: 'hsl(320, 85%, 55%)', via: 'hsl(290, 75%, 50%)', to: 'hsl(260, 90%, 65%)' } },
    { name: 'Lime Green', hsl: '142 76% 47%', gradient: { from: 'hsl(142, 76%, 47%)', via: 'hsl(160, 80%, 40%)', to: 'hsl(100, 70%, 50%)' } },
    { name: 'Sunny Orange', hsl: '35 96% 57%', gradient: { from: 'hsl(35, 96%, 57%)', via: 'hsl(45, 90%, 60%)', to: 'hsl(20, 95%, 55%)' } },
    { name: 'Cool Violet', hsl: '262 85% 60%', gradient: { from: 'hsl(262, 85%, 60%)', via: 'hsl(240, 80%, 65%)', to: 'hsl(280, 90%, 70%)' } },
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
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    
    // setActiveColor needs to be called to apply the color and gradient
    setActiveColor(savedColorName);
  // eslint-disable-next-line react-hooks/exhaustive-deps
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

     // Set gradient variables
     if (color.gradient) {
        root.style.setProperty('--gradient-from', color.gradient.from);
        root.style.setProperty('--gradient-via', color.gradient.via);
        root.style.setProperty('--gradient-to', color.gradient.to);
     }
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
