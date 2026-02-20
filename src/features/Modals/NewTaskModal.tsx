import {
  Dialog,
  DialogClose,
  DialogHeader,
  DialogTitle,
  DialogContent,
} from "@/components/ui/dialog";
import { NewTaskForm } from "../Forms/NewTaskForm";
import { useUIStore } from "@/stores/UIStore";
import { useTaskFormStore } from "@/stores/taskFormStore";

export const NewTaskModal = () => {
  const { isTaskModalOpen, closeTaskModal } = useUIStore();
  const { selectedTask } = useTaskFormStore();
  return (
    <Dialog open={isTaskModalOpen} onOpenChange={closeTaskModal}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {!selectedTask ? "Create New Task" : "Edit a Task"}
          </DialogTitle>
          <DialogClose />
        </DialogHeader>
        {/* Form fields would go here */}
        <NewTaskForm />
      </DialogContent>
    </Dialog>
  );
};
