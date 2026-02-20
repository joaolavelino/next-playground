import PriorityBadge from "@/components/PriorityBadge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { useTaskFormStore } from "@/stores/taskFormStore";
import { Task, useTaskStore } from "@/stores/taskStore";
import { useUIStore } from "@/stores/UIStore";
import { format } from "date-fns";
import { CheckCircle, Pencil, Trash2 } from "lucide-react";

interface TaskCardProps {
  task: Task;
}

const TaskCard = ({ task }: TaskCardProps) => {
  const { toggleTaskCompletion, removeTask } = useTaskStore();
  const { setEditingTask } = useTaskFormStore();
  const { openTaskModal } = useUIStore();

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    openTaskModal();
  };
  return (
    <Card
      key={task.id}
      className={`pb-3  ${task.completed && "opacity-20"}`}
      onClick={() => toggleTaskCompletion(task.id)}
    >
      <CardContent>
        <CardTitle className="flex items-center gap-2">
          <PriorityBadge priority={task.priority} />
          {task.title}
        </CardTitle>
        <CardDescription className="text-xs mt-1">
          {task.description}
        </CardDescription>
        <p>{task.completed}</p>

        <div className="flex flex-row gap-2 items-center justify-between">
          <p className="text-sm font-bold">
            {task.dueDate ? format(task.dueDate, "dd/MM/yyyy") : ""}
          </p>
          <div className="space-x-2">
            <Button
              size="icon"
              variant="ghost"
              title="Edit task"
              onClick={(e) => {
                e.stopPropagation();
                handleEditTask(task);
              }}
            >
              <Pencil />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                removeTask(task.id);
              }}
              title="Delete task"
            >
              <Trash2 />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                toggleTaskCompletion(task.id);
              }}
              title="Complete task"
            >
              <CheckCircle />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TaskCard;
