import { motion } from "framer-motion";
import { useDroppable } from "@dnd-kit/core";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TaskCard } from "./TaskCard";
import { Plus, MoreHorizontal } from "lucide-react";

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: "low" | "medium" | "high" | "critical";
  status: "todo" | "in-progress" | "done";
  assignees: string[];
  dueDate?: string;
  createdAt: string;
}

interface Column {
  id: string;
  title: string;
  tasks: Task[];
}

interface KanbanColumnProps {
  column: Column;
  onTaskClick: (task: Task) => void;
  onAddTask: () => void;
}

export const KanbanColumn = ({ column, onTaskClick, onAddTask }: KanbanColumnProps) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const getColumnColor = (columnId: string) => {
    switch (columnId) {
      case "todo":
        return "bg-muted";
      case "in-progress":
        return "bg-info/10";
      case "done":
        return "bg-success/10";
      default:
        return "bg-muted";
    }
  };

  const getColumnTextColor = (columnId: string) => {
    switch (columnId) {
      case "todo":
        return "text-muted-foreground";
      case "in-progress":
        return "text-info";
      case "done":
        return "text-success";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <div className="w-80">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <h3 className={`font-semibold ${getColumnTextColor(column.id)}`}>
            {column.title}
          </h3>
          <Badge variant="secondary" className="text-xs">
            {column.tasks.length}
          </Badge>
        </div>
        <div className="flex items-center space-x-1">
          <Button variant="ghost" size="sm" onClick={onAddTask}>
            <Plus className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <motion.div
        ref={setNodeRef}
        className={`min-h-[500px] rounded-xl p-4 space-y-3 transition-colors ${
          getColumnColor(column.id)
        } ${isOver ? "ring-2 ring-primary" : ""}`}
        animate={{
          backgroundColor: isOver ? "hsl(var(--primary) / 0.05)" : undefined,
        }}
        transition={{ duration: 0.2 }}
      >
        {column.tasks.map((task, index) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
          >
            <TaskCard task={task} onClick={() => onTaskClick(task)} />
          </motion.div>
        ))}
        
        {column.tasks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-12 text-muted-foreground"
          >
            <div className="text-center">
              <p className="text-sm">No tasks yet</p>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onAddTask}
                className="mt-2"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add first task
              </Button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};