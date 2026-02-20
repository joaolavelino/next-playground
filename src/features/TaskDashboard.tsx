"use client";

import { useTaskStore } from "@/stores/taskStore";
import { NewTaskModal } from "./Modals/NewTaskModal";
import NoTasks from "./NoTasks";
import TaskList from "./TaskList";

export const TaskDashboard = () => {
  const { tasks } = useTaskStore();
  return (
    <div className=" w-full flex-1">
      {tasks.length === 0 ? <NoTasks /> : <TaskList />}

      <NewTaskModal />
    </div>
  );
};
