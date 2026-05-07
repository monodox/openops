import { ConsoleLayout } from "@/components/console/console-layout";
import { TasksView } from "@/components/console/tasks/tasks-view";

export default function TasksPage() {
  return (
    <ConsoleLayout>
      <TasksView />
    </ConsoleLayout>
  );
}
