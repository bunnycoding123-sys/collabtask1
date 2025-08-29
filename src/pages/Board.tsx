import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useNavigate, useParams } from "react-router-dom";
import { KanbanBoard } from "@/components/board/KanbanBoard";
import { TaskModal } from "@/components/board/TaskModal";
import { 
  ArrowLeft, 
  Plus, 
  Users, 
  Settings, 
  Calendar,
  Filter,
  Search,
  MoreHorizontal
} from "lucide-react";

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

const Board = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data - in real app this would come from API/Supabase
  const [boardData, setBoardData] = useState({
    title: "Product Launch",
    description: "Q1 2024 product launch planning and execution",
    members: [
      { id: "1", name: "John Doe", avatar: "/api/placeholder/32/32" },
      { id: "2", name: "Jane Smith", avatar: "/api/placeholder/32/32" },
      { id: "3", name: "Mike Johnson", avatar: "/api/placeholder/32/32" },
    ]
  });

  const [columns, setColumns] = useState<Column[]>([
    {
      id: "todo",
      title: "To Do",
      tasks: [
        {
          id: "1",
          title: "Design landing page",
          description: "Create wireframes and mockups for the new landing page",
          priority: "high",
          status: "todo",
          assignees: ["1"],
          dueDate: "2024-02-15",
          createdAt: "2024-02-01"
        },
        {
          id: "2", 
          title: "Setup development environment",
          priority: "medium",
          status: "todo",
          assignees: ["2"],
          createdAt: "2024-02-02"
        }
      ]
    },
    {
      id: "in-progress",
      title: "In Progress", 
      tasks: [
        {
          id: "3",
          title: "Implement authentication",
          description: "Build user registration and login functionality",
          priority: "critical",
          status: "in-progress",
          assignees: ["1", "3"],
          dueDate: "2024-02-10",
          createdAt: "2024-01-30"
        }
      ]
    },
    {
      id: "done",
      title: "Done",
      tasks: [
        {
          id: "4",
          title: "Project kickoff meeting",
          priority: "low",
          status: "done",
          assignees: ["1", "2", "3"],
          createdAt: "2024-01-28"
        }
      ]
    }
  ]);

  const handleTaskMove = (taskId: string, newColumnId: string) => {
    setColumns(prev => {
      const newColumns = prev.map(column => ({
        ...column,
        tasks: column.tasks.filter(task => task.id !== taskId)
      }));
      
      const targetColumn = newColumns.find(col => col.id === newColumnId);
      const taskToMove = prev.flatMap(col => col.tasks).find(task => task.id === taskId);
      
      if (targetColumn && taskToMove) {
        targetColumn.tasks.push({
          ...taskToMove,
          status: newColumnId as Task["status"]
        });
      }
      
      return newColumns;
    });
  };

  const addNewTask = (columnId: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: "New Task",
      priority: "medium",
      status: columnId as Task["status"],
      assignees: [],
      createdAt: new Date().toISOString()
    };
    
    setColumns(prev => prev.map(col => 
      col.id === columnId 
        ? { ...col, tasks: [...col.tasks, newTask] }
        : col
    ));
    
    setSelectedTask(newTask);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigate("/dashboard")}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-xl font-semibold">{boardData.title}</h1>
                <p className="text-sm text-muted-foreground">{boardData.description}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="hidden md:flex relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                Sync Calendar
              </Button>
              <Button variant="outline" size="sm">
                <Users className="h-4 w-4 mr-2" />
                Invite
              </Button>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Board Members */}
      <div className="container mx-auto px-4 py-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-muted-foreground">Team Members:</span>
            <div className="flex -space-x-2">
              {boardData.members.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Avatar className="border-2 border-background">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                </motion.div>
              ))}
              <Button variant="outline" size="sm" className="rounded-full w-8 h-8 p-0 ml-2">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline">
              {columns.reduce((acc, col) => acc + col.tasks.length, 0)} tasks
            </Badge>
            <Badge variant="outline">
              {boardData.members.length} members
            </Badge>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="container mx-auto px-4 py-6">
        <KanbanBoard
          columns={columns}
          onTaskMove={handleTaskMove}
          onTaskClick={setSelectedTask}
          onAddTask={addNewTask}
        />
      </div>

      {/* Task Modal */}
      <AnimatePresence>
        {selectedTask && (
          <TaskModal
            task={selectedTask}
            onClose={() => setSelectedTask(null)}
            onUpdate={(updatedTask) => {
              setColumns(prev => prev.map(col => ({
                ...col,
                tasks: col.tasks.map(task => 
                  task.id === updatedTask.id ? updatedTask : task
                )
              })));
              setSelectedTask(updatedTask);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Board;