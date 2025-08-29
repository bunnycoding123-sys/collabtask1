import { motion } from "framer-motion";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, MessageCircle, Paperclip } from "lucide-react";
import { cn } from "@/lib/utils";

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

interface TaskCardProps {
  task: Task;
  onClick: () => void;
  isDragging?: boolean;
}

export const TaskCard = ({ task, onClick, isDragging = false }: TaskCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({
    id: task.id,
    disabled: isDragging,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "low":
        return "bg-priority-low";
      case "medium":
        return "bg-priority-medium";
      case "high":
        return "bg-priority-high";
      case "critical":
        return "bg-priority-critical";
      default:
        return "bg-muted";
    }
  };

  const getPriorityLabel = (priority: string) => {
    return priority.charAt(0).toUpperCase() + priority.slice(1);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "cursor-pointer select-none",
        isSortableDragging && "opacity-50",
        isDragging && "shadow-xl"
      )}
    >
      <Card 
        className="border-0 shadow-soft hover:shadow-md transition-all duration-200 bg-card"
        onClick={onClick}
      >
        <CardContent className="p-4">
          <div className="space-y-3">
            {/* Priority & Title */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`} />
                <Badge variant="outline" className="text-xs">
                  {getPriorityLabel(task.priority)}
                </Badge>
              </div>
              <h4 className="font-medium text-sm leading-tight">{task.title}</h4>
            </div>

            {/* Description */}
            {task.description && (
              <p className="text-xs text-muted-foreground line-clamp-2">
                {task.description}
              </p>
            )}

            {/* Due Date */}
            {task.dueDate && (
              <div className="flex items-center space-x-1">
                <Calendar className="h-3 w-3 text-muted-foreground" />
                <span 
                  className={cn(
                    "text-xs",
                    isOverdue(task.dueDate) 
                      ? "text-destructive font-medium" 
                      : "text-muted-foreground"
                  )}
                >
                  {formatDate(task.dueDate)}
                </span>
              </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between">
              {/* Assignees */}
              <div className="flex -space-x-1">
                {task.assignees.slice(0, 3).map((assigneeId, index) => (
                  <Avatar key={assigneeId} className="w-6 h-6 border border-background">
                    <AvatarImage src={`/api/placeholder/24/24`} />
                    <AvatarFallback className="text-xs">
                      {String.fromCharCode(65 + index)}
                    </AvatarFallback>
                  </Avatar>
                ))}
                {task.assignees.length > 3 && (
                  <div className="w-6 h-6 rounded-full bg-muted border border-background flex items-center justify-center">
                    <span className="text-xs text-muted-foreground">
                      +{task.assignees.length - 3}
                    </span>
                  </div>
                )}
              </div>

              {/* Meta Icons */}
              <div className="flex items-center space-x-2 text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <MessageCircle className="h-3 w-3" />
                  <span className="text-xs">2</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Paperclip className="h-3 w-3" />
                  <span className="text-xs">1</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};