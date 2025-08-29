import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  X, 
  Calendar as CalendarIcon, 
  User, 
  Flag, 
  MessageCircle, 
  Paperclip,
  Clock,
  Save
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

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

interface TaskModalProps {
  task: Task;
  onClose: () => void;
  onUpdate: (task: Task) => void;
}

export const TaskModal = ({ task, onClose, onUpdate }: TaskModalProps) => {
  const [formData, setFormData] = useState(task);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    task.dueDate ? new Date(task.dueDate) : undefined
  );

  const mockComments = [
    {
      id: "1",
      author: "John Doe",
      content: "Great progress on this task! Looking forward to the final version.",
      timestamp: "2 hours ago",
      avatar: "/api/placeholder/32/32"
    },
    {
      id: "2", 
      author: "Jane Smith",
      content: "I've added some mockups to the attachments. Let me know what you think!",
      timestamp: "1 day ago",
      avatar: "/api/placeholder/32/32"
    }
  ];

  const handleSave = () => {
    const updatedTask = {
      ...formData,
      dueDate: selectedDate?.toISOString() || formData.dueDate
    };
    onUpdate(updatedTask);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "low":
        return "bg-priority-low text-white";
      case "medium": 
        return "bg-priority-medium text-black";
      case "high":
        return "bg-priority-high text-white";
      case "critical":
        return "bg-priority-critical text-white";
      default:
        return "bg-muted";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: "spring", duration: 0.3 }}
        className="bg-card rounded-2xl shadow-xl border border-border max-w-4xl w-full max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${getPriorityColor(formData.priority).split(' ')[0]}`} />
            <h2 className="text-lg font-semibold">Task Details</h2>
          </div>
          <div className="flex items-center space-x-2">
            <Button onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex h-[calc(90vh-120px)]">
          {/* Main Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="text-lg font-medium"
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Add a description..."
                  value={formData.description || ""}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={4}
                />
              </div>

              {/* Properties Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Priority */}
                <div className="space-y-2">
                  <Label>Priority</Label>
                  <Select 
                    value={formData.priority} 
                    onValueChange={(value) => setFormData(prev => ({ 
                      ...prev, 
                      priority: value as Task["priority"]
                    }))}
                  >
                    <SelectTrigger>
                      <SelectValue>
                        <div className="flex items-center space-x-2">
                          <Flag className="h-4 w-4" />
                          <span className="capitalize">{formData.priority}</span>
                        </div>
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 rounded-full bg-priority-low" />
                          <span>Low</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="medium">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 rounded-full bg-priority-medium" />
                          <span>Medium</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="high">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 rounded-full bg-priority-high" />
                          <span>High</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="critical">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 rounded-full bg-priority-critical" />
                          <span>Critical</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Status */}
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select 
                    value={formData.status} 
                    onValueChange={(value) => setFormData(prev => ({ 
                      ...prev, 
                      status: value as Task["status"]
                    }))}
                  >
                    <SelectTrigger>
                      <SelectValue>
                        <span className="capitalize">{formData.status.replace('-', ' ')}</span>
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todo">To Do</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="done">Done</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Due Date */}
                <div className="space-y-2">
                  <Label>Due Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !selectedDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        initialFocus
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Assignees */}
                <div className="space-y-2">
                  <Label>Assignees</Label>
                  <div className="flex items-center space-x-2">
                    <div className="flex -space-x-1">
                      {formData.assignees.slice(0, 3).map((assigneeId, index) => (
                        <Avatar key={assigneeId} className="w-8 h-8 border-2 border-background">
                          <AvatarImage src="/api/placeholder/32/32" />
                          <AvatarFallback className="text-xs">
                            {String.fromCharCode(65 + index)}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                    <Button variant="outline" size="sm">
                      <User className="h-4 w-4 mr-2" />
                      Assign
                    </Button>
                  </div>
                </div>
              </div>

              {/* Tabs for Comments and Activity */}
              <Tabs defaultValue="comments" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="comments">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Comments
                  </TabsTrigger>
                  <TabsTrigger value="activity">
                    <Clock className="h-4 w-4 mr-2" />
                    Activity
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="comments" className="space-y-4">
                  {mockComments.map((comment) => (
                    <Card key={comment.id} className="border-0 bg-muted/50">
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={comment.avatar} />
                            <AvatarFallback>{comment.author[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium text-sm">{comment.author}</span>
                              <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                            </div>
                            <p className="text-sm text-foreground">{comment.content}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  <div className="flex space-x-2">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src="/api/placeholder/32/32" />
                      <AvatarFallback>You</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <Textarea 
                        placeholder="Add a comment..." 
                        rows={2}
                      />
                      <div className="flex justify-end mt-2">
                        <Button size="sm">Comment</Button>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="activity">
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <div>Task created by John Doe on {format(new Date(formData.createdAt), "PPP")}</div>
                    <div>Priority changed from Medium to High</div>
                    <div>Due date set to {selectedDate ? format(selectedDate, "PPP") : "None"}</div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-80 border-l border-border p-6 bg-muted/20 overflow-y-auto">
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-3">Quick Actions</h3>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Paperclip className="h-4 w-4 mr-2" />
                    Add Attachment
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    Add to Calendar
                  </Button>
                </div>
              </div>

              <div>
                <h3 className="font-medium mb-3">Task Info</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Created</span>
                    <span>{format(new Date(formData.createdAt), "MMM d")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Priority</span>
                    <Badge className={getPriorityColor(formData.priority)}>
                      {formData.priority.charAt(0).toUpperCase() + formData.priority.slice(1)}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status</span>
                    <span className="capitalize">{formData.status.replace('-', ' ')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};