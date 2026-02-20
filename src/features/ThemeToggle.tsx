"use client";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useUIStore } from "@/stores/UIStore";
import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useUIStore();

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div className="flex gap-2 items-center">
      <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} />
      <Label>
        {theme == `dark` ? (
          <Moon key="moon" size={16} />
        ) : (
          <Sun key="sun" size={16} />
        )}
      </Label>
    </div>
  );
};
