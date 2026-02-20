import { PriorityOptions } from "@/_const/TaskConstants";
import { ChevronsDown, ChevronsUp, Equal } from "lucide-react";

export interface PriorityBadgeProps {
  priority: PriorityOptions;
}

const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  switch (priority) {
    case "high":
      return (
        <ChevronsUp className="p-0.5 size-5 rounded-full bg-red-200 dark:bg-red-700 text-red-700 dark:text-red-300 " />
      );
    case "medium":
      return (
        <Equal className="p-0.5 size-5 rounded-full bg-yellow-200 dark:bg-yellow-700 text-yellow-800 dark:text-yellow-200 " />
      );
    case "low":
      return (
        <ChevronsDown className="p-0.5 size-5 rounded-full bg-green-200 dark:bg-green-700 text-green-700 dark:text-green-300 " />
      );
    default:
      break;
  }
};

export default PriorityBadge;
