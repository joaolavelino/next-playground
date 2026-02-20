import { PRIORITY_OPTIONS } from "@/_const/TaskConstants";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useTaskFormStore } from "@/stores/taskFormStore";
import { useTaskStore } from "@/stores/taskStore";
import { useUIStore } from "@/stores/UIStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns/format";
import { CalendarIcon, SearchCheck } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

const taskSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  dueDate: z.date().optional(),
  priority: z.enum(["low", "medium", "high"]),
});

// 1. This is for your UI/React Hook Form (Uses Date objects)
export type TaskFormValues = z.infer<typeof taskSchema>;

export const NewTaskForm = () => {
  const {
    formData,
    updateFormData,
    resetForm,
    currentStep,
    nextStep,
    prevStep,
    selectedTask,
  } = useTaskFormStore();

  const { addTask, editTask } = useTaskStore();
  const { closeTaskModal } = useUIStore();

  const initialData = {
    ...formData,
    dueDate: formData.dueDate ? new Date(formData.dueDate) : undefined,
  };
  const {
    register,
    control,
    handleSubmit,
    reset,
    getValues,
    trigger, // to manually trigger validation
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    mode: "onBlur",
    defaultValues: initialData,
  });

  const stepFields = {
    1: ["title", "description", "priority"] as const,
    2: ["priority"] as const,
    3: [] as const,
  };

  function handleStepChange(type: "next" | "prev") {
    trigger(stepFields[currentStep]).then((isValid) => {
      if (isValid) {
        updateFormData(getValues());
        if (type === "next") {
          nextStep();
        } else {
          prevStep();
        }
      }
    });
  }

  function handleReset() {
    reset(initialData);
    resetForm();
  }

  function handleSubmitForm(data: TaskFormValues) {
    console.log("Form Submitted:", data);
    if (selectedTask) {
      editTask(selectedTask, data);
    } else {
      addTask(data);
    }
    closeTaskModal();
    resetForm();
    reset(initialData);
  }

  return (
    <form onSubmit={handleSubmit(handleSubmitForm)} className="flex flex-col">
      <div className="flex-1">
        {currentStep === 1 && (
          <div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="What are you working on?"
                {...register("title")}
                defaultValue={formData.title}
              />
              <div className="h-8 text-red-500">
                {errors.title && (
                  <p className="text-xs">{errors.title.message}</p>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="description">Description (optional)</Label>
              <Textarea
                id="description"
                placeholder="Tell me more, tell me more... or don't..."
                {...register("description")}
                defaultValue={formData.description}
              />
              <div className="h-8 text-red-500">
                {errors.description && (
                  <p className="text-xs">{errors.description.message}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="priority">Priority</Label>
              <Controller
                control={control}
                name="priority"
                render={({ field }) => (
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <SelectTrigger
                      className={errors.priority ? "border-red-500" : "w-full"}
                    >
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(PRIORITY_OPTIONS).map(([key, value]) => (
                        <SelectItem key={key} value={value}>
                          <span className="capitalize">{value}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />

              <div className="h-8 text-red-500">
                {errors.priority && (
                  <p className="text-xs">{errors.priority.message}</p>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="dueDate">Due Date</Label>
              <Controller
                control={control}
                name="dueDate"
                render={({ field }) => (
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !field.value && "text-muted-foreground",
                          errors.dueDate && "border-red-500",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {field.value ? (
                          format(field.value, "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange} // Updates the Store/RHF directly with a Date object
                      />
                    </PopoverContent>
                  </Popover>
                )}
              />
              <div className="h-8 text-red-500">
                {errors.dueDate && (
                  <p className="text-xs">{errors.dueDate.message}</p>
                )}
              </div>
            </div>
          </div>
        )}
        {currentStep === 3 && (
          <div className="flex flex-col gap-2 ">
            <div className="flex flex-col items-center gap-2 ">
              <SearchCheck
                className="mx-auto text-green-800 dark:text-green-300 p-2 bg-green-100 dark:bg-green-900 rounded-full"
                size={48}
              />
              <h2 className="text font-bold">Review Your Task</h2>
            </div>
            <div className="text-sm text-zinc-700 dark:text-zinc-300 space-y-1 p-4 my-4 bg-zinc-100 dark:bg-zinc-800 rounded-md border border-zinc-200 dark:border-zinc-700">
              <strong className="text-lg">{getValues("title")}</strong>
              <br />
              <strong>Description:</strong> {getValues("description") || "..."}
              <br />
              <strong>Priority:</strong> {getValues("priority")}
              <br />
              <strong>Due Date:</strong>{" "}
              {getValues("dueDate")
                ? format(getValues("dueDate")!, "PPP")
                : "No date set"}
              <Button type="submit" className="w-full mt-6">
                {!selectedTask ? "Create Task" : "Save changes"}
              </Button>
            </div>
          </div>
        )}
      </div>
      <footer className="flex gap-8 justify-between">
        <Button type="button" variant="ghost" size={"sm"} onClick={handleReset}>
          Reset
        </Button>
        {currentStep > 1 && (
          <Button
            type="button"
            size={"sm"}
            onClick={() => handleStepChange("prev")}
          >
            Previous
          </Button>
        )}
        {currentStep < 3 && (
          <Button
            type="button"
            size={"sm"}
            onClick={(e) => {
              e.stopPropagation();
              handleStepChange("next");
            }}
          >
            Next
          </Button>
        )}
      </footer>
    </form>
  );
};
