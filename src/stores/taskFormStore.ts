import { TaskFormValues } from "@/features/Forms/NewTaskForm";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { Task } from "./taskStore";
import { smartStorage } from "@/lib/smartStorage";

export type StepNumber = 1 | 2 | 3;
interface TaskFormStore {
  currentStep: StepNumber;
  selectedTask: string | null;
  nextStep: () => void;
  prevStep: () => void;
  //formData Cache for Multi Step Form
  formData: TaskFormValues;
  updateFormData: (data: Partial<TaskFormStore["formData"]>) => void;
  resetForm: () => void;
  setEditingTask: (task: Task) => void;
  setNewTask: () => void;
}

export const initialFormData: TaskFormValues = {
  title: "",
  dueDate: undefined,
  priority: "medium",
  description: "",
};

export const useTaskFormStore = create(
  devtools(
    persist<TaskFormStore>(
      (set) => ({
        //Multi Step Form State
        currentStep: 1,
        selectedTask: null,
        nextStep: () =>
          set((state) => ({
            currentStep: Math.min(state.currentStep + 1, 4) as StepNumber,
          })),
        prevStep: () =>
          set((state) => ({
            currentStep: Math.max(state.currentStep - 1, 1) as StepNumber,
          })),
        //form data cache
        formData: initialFormData,
        updateFormData: (data) =>
          set((state) => ({
            formData: { ...state.formData, ...data },
          })),
        resetForm: () => set({ formData: initialFormData, currentStep: 1 }),
        setEditingTask: (task) =>
          set({
            selectedTask: task.id,
            currentStep: 1,
            formData: {
              title: task.title,
              dueDate: task.dueDate,
              priority: task.priority,
              description: task.description,
            },
          }),
        setNewTask: () =>
          set({
            selectedTask: null,
            currentStep: 1,
            formData: initialFormData,
          }),
      }),
      {
        name: "task-form-store",
        storage: smartStorage,
      },
    ),
  ),
);
