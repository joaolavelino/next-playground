import smartStorage from "@/lib/smartStorage";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { toast } from "sonner";

export type Task = {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  dueDate?: Date;
  priority: "low" | "medium" | "high";
};

export type NewTaskPayload = Omit<Task, "id" | "createdAt" | "completed">;

interface TaskStore {
  tasks: Task[];
  addTask: (payload: NewTaskPayload) => void;
  removeTask: (id: string) => void;
  toggleTaskCompletion: (id: string) => void;
  editTask: (id: string, data: Partial<NewTaskPayload>) => void;
}

export const useTaskStore = create(
  devtools(
    persist<TaskStore>(
      (set) => ({
        tasks: [],

        addTask: (payload: NewTaskPayload) => {
          set((state) => ({
            tasks: [
              ...state.tasks,
              {
                id: crypto.randomUUID(),
                title: payload.title,
                description: payload.description,
                priority: payload.priority,
                completed: false,
                createdAt: new Date(),
                dueDate: payload.dueDate,
              },
            ],
          }));
          toast("Task sucessfully added on your task list");
        },

        removeTask: (id: string) =>
          set((state) => ({
            tasks: state.tasks.filter((task) => task.id !== id),
          })),

        editTask: (id: string, data: Partial<NewTaskPayload>) =>
          set((state) => ({
            tasks: state.tasks.map((task) =>
              task.id === id ? { ...task, ...data } : task,
            ),
          })),

        toggleTaskCompletion: (id: string) =>
          set((state) => ({
            tasks: state.tasks.map((task) =>
              task.id === id ? { ...task, completed: !task.completed } : task,
            ),
          })),
      }),
      {
        // Persist the store in local storage
        name: "task-store",
        storage: smartStorage,
      },
    ),
  ),
);
