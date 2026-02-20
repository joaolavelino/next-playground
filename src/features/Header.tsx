"use client";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { Plus } from "lucide-react";
import { useUIStore } from "@/stores/UIStore";
import { useTaskFormStore } from "@/stores/taskFormStore";

export const Header = () => {
  const { openTaskModal } = useUIStore();
  const { setNewTask } = useTaskFormStore();

  const handleNewTask = () => {
    setNewTask();
    openTaskModal();
  };
  return (
    <header className="w-full flex items-center justify-between p-4">
      <h1 className="text-lg font-semibold text-zinc-900 dark:text-white flex flex-col leading-[0.65]">
        <span>next +</span>
        <span>zustand</span>
        <span>playground</span>
      </h1>
      <div className="flex gap-4">
        <ThemeToggle />
        <Button
          className="rounded-full md:round-md md:hidden"
          size={"icon-lg"}
          onClick={handleNewTask}
        >
          <Plus />
        </Button>
        <Button
          className="rounded-full md:round-md hidden md:flex gap-2"
          onClick={handleNewTask}
        >
          <Plus /> <span>New task</span>
        </Button>
      </div>
    </header>
  );
};
