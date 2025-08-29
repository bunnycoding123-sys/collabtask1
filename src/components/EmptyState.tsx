import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Users, ArrowRight, Lightbulb } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface EmptyStateProps {
  onCreateBoard: () => void;
  onInviteMembers: () => void;
}

const EmptyState = ({ onCreateBoard, onInviteMembers }: EmptyStateProps) => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Plus className="h-6 w-6" />,
      title: "Create your first board",
      description: "Organize your projects with custom boards",
      action: onCreateBoard,
      color: "text-primary"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Invite your team",
      description: "Collaborate with colleagues in real-time",
      action: onInviteMembers,
      color: "text-secondary"
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Explore features",
      description: "Discover drag-and-drop, comments, and more",
      action: () => navigate("/onboarding"),
      color: "text-success"
    }
  ];

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-8">
      <div className="max-w-4xl mx-auto text-center">
        {/* Welcome Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-32 h-32 mx-auto mb-8 bg-gradient-primary rounded-3xl flex items-center justify-center"
          >
            <motion.div
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3
              }}
            >
              <Plus className="h-16 w-16 text-white" />
            </motion.div>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4"
          >
            Welcome to CollabTask!
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Start your journey to better team collaboration. Create your first board or invite team members to get started.
          </motion.p>
        </motion.div>

        {/* Action Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid md:grid-cols-3 gap-6 mb-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
              whileHover={{ y: -4 }}
              className="cursor-pointer"
              onClick={feature.action}
            >
              <Card className="border-0 shadow-soft hover:shadow-lg transition-all duration-300 p-6">
                <CardContent className="pt-0">
                  <div className="text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-muted/50 flex items-center justify-center ${feature.color}`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
                    <ArrowRight className="h-4 w-4 mx-auto text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Primary Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            onClick={onCreateBoard}
            size="lg"
            className="px-8 py-3 text-base"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create Your First Board
          </Button>
          
          <Button
            onClick={onInviteMembers}
            variant="outline"
            size="lg"
            className="px-8 py-3 text-base"
          >
            <Users className="h-5 w-5 mr-2" />
            Invite Team Members
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default EmptyState;