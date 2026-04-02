"use client";

import { useEffect, useState } from "react";
import { Search, Bell, Sun, Moon } from "lucide-react";

export function Topbar() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial system/class state
    if (document.documentElement.classList.contains("dark")) {
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains("dark")) {
      root.classList.remove("dark");
      setIsDark(false);
    } else {
      root.classList.add("dark");
      setIsDark(true);
    }
  };

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-card/60 backdrop-blur-md sticky top-0 z-20">
      <div className="flex-1 flex justify-start">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search inventory, transactions..." 
            className="w-full h-9 pl-9 pr-4 rounded-md border border-input bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme}
          className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted text-muted-foreground transition-colors"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
        <button className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted text-muted-foreground transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full bg-destructive border border-card"></span>
        </button>
        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-600 to-primary flex items-center justify-center shadow-sm text-xs font-medium text-white ring-2 ring-background cursor-pointer">
          A
        </div>
      </div>
    </header>
  );
}
