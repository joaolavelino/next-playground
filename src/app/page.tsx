import { TaskDashboard } from "@/features/TaskDashboard";

export default function Home() {
  return (
    <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center gap-16 py-16 px-8 sm:items-start">
      <TaskDashboard />
    </main>
  );
}
