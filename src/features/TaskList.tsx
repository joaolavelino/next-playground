import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import { useTaskStore } from "@/stores/taskStore";
import { useUIStore } from "@/stores/UIStore";
import { CircleOff, X } from "lucide-react";
import { useMemo } from "react";
import TaskCard from "./TaskCard";

const TaskList = () => {
  const { tasks } = useTaskStore();
  const { searchQuery, setSearchQuery } = useUIStore();
  const filteredTasks = useMemo(() => {
    return searchQuery.length >= 3
      ? tasks.filter((tasks) =>
          tasks.title
            .toLocaleLowerCase()
            .includes(searchQuery.toLocaleLowerCase()),
        )
      : tasks;
  }, [tasks, searchQuery]);

  return (
    <div className="space-y-4">
      <ButtonGroup className="w-full">
        <Input
          id="search"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for a task"
        />
        <Button variant="outline" onClick={() => setSearchQuery("")}>
          <X />
        </Button>
      </ButtonGroup>

      {filteredTasks.map((task) => (
        <TaskCard task={task} key={task.id} />
      ))}

      {tasks.length > 0 && filteredTasks.length == 0 && (
        <div className="w-full rounded-lg p-8 bg-zinc-100 dark:bg-zinc-900 flex flex-col items-center">
          <CircleOff size={60} />
          <p className="font-extrabold mt-4">No tasks found</p>
          <p className="text-xs font-semibold text-zinc-500">
            Searched by &apos;{searchQuery}&apos;
          </p>
        </div>
      )}
    </div>
  );
};

export default TaskList;
