import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useNavigate } from "react-router-dom";
import { 
  Plus, 
  Search, 
  Bell, 
  Calendar, 
  Users, 
  TrendingUp,
  MoreHorizontal,
  Filter
} from "lucide-react";
import EmptyState from "@/components/EmptyState";
import ProfileDropdown from "@/components/ProfileDropdown";
import BoardActions from "@/components/BoardActions";
import { useToast } from "@/hooks/use-toast";

interface Board {
  id: string;
  title: string;
  description: string;
  progress: number;
  members: number;
  tasks: number;
  color: string;
  lastActive: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [isFirstTime, setIsFirstTime] = useState(false); // This would come from user state
  const { toast } = useToast();

  const mockBoards: Board[] = [
    {
      id: "1",
      title: "Product Launch",
      description: "Q1 2024 product launch planning and execution",
      progress: 75,
      members: 8,
      tasks: 24,
      color: "bg-primary",
      lastActive: "2 hours ago"
    },
    {
      id: "2", 
      title: "Marketing Campaign",
      description: "Social media and digital marketing initiatives",
      progress: 45,
      members: 5,
      tasks: 16,
      color: "bg-secondary",
      lastActive: "5 hours ago"
    },
    {
      id: "3",
      title: "Design System",
      description: "Building the next generation design system",
      progress: 90,
      members: 4,
      tasks: 12,
      color: "bg-success",
      lastActive: "1 day ago"
    }
  ];

  const stats = [
    {
      title: "Active Boards",
      value: "12",
      description: "Across all teams",
      icon: <Calendar className="h-4 w-4" />
    },
    {
      title: "Team Members",
      value: "24",
      description: "Online now: 18",
      icon: <Users className="h-4 w-4" />
    },
    {
      title: "Tasks Completed",
      value: "147",
      description: "+12% from last week",
      icon: <TrendingUp className="h-4 w-4" />
    }
  ];

  const handleCreateBoard = () => {
    toast({
      title: "Feature Coming Soon",
      description: "Board creation will be available after Supabase integration.",
    });
  };

  const handleInviteMembers = () => {
    toast({
      title: "Feature Coming Soon", 
      description: "Member invitations will be available after Supabase integration.",
    });
  };

  // Show empty state for new users
  if (isFirstTime || mockBoards.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  CollabTask
                </h1>
              </div>
              <div className="flex items-center space-x-4">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <Bell className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Notifications</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                <ProfileDropdown />
              </div>
            </div>
          </div>
        </header>
        <EmptyState 
          onCreateBoard={handleCreateBoard}
          onInviteMembers={handleInviteMembers}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                CollabTask
              </h1>
              <div className="hidden md:flex relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search boards, tasks, or people..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-96"
                />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <Bell className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Notifications</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <ProfileDropdown />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold mb-2">Good morning, John!</h2>
          <p className="text-muted-foreground">
            You have 5 tasks due today and 3 team updates waiting for you.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid md:grid-cols-3 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="border-0 shadow-soft">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {stat.description}
                    </p>
                  </div>
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    {stat.icon}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Boards Section */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">Your Boards</h3>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button onClick={() => navigate("/boards/new")}>
              <Plus className="h-4 w-4 mr-2" />
              Create Board
            </Button>
          </div>
        </div>

        {/* Boards Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
        >
          {mockBoards.map((board, index) => (
            <motion.div
              key={board.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              whileHover={{ y: -4 }}
              className="cursor-pointer"
              onClick={() => navigate(`/boards/${board.id}`)}
            >
              <Card className="border-0 shadow-soft hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className={`w-3 h-3 rounded-full ${board.color}`} />
                    <BoardActions 
                      boardId={board.id}
                      userRole="admin"
                    />
                  </div>
                  <CardTitle className="text-lg">{board.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {board.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progress</span>
                        <span>{board.progress}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <motion.div
                          className={`h-2 rounded-full ${board.color}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${board.progress}%` }}
                          transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center">
                          <Users className="h-3 w-3 mr-1" />
                          {board.members}
                        </span>
                        <span>{board.tasks} tasks</span>
                      </div>
                      <span>{board.lastActive}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-gradient-card rounded-2xl p-6 border border-border"
        >
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <Button variant="outline" className="justify-start h-auto p-4">
              <Plus className="h-5 w-5 mr-3" />
              <div className="text-left">
                <div className="font-medium">Create New Board</div>
                <div className="text-sm text-muted-foreground">Start a new project</div>
              </div>
            </Button>
            <Button variant="outline" className="justify-start h-auto p-4">
              <Users className="h-5 w-5 mr-3" />
              <div className="text-left">
                <div className="font-medium">Invite Team Members</div>
                <div className="text-sm text-muted-foreground">Grow your team</div>
              </div>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;