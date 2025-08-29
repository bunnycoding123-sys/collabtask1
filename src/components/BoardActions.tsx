import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  UserPlus, 
  Calendar,
  Archive,
  Copy,
  Settings
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BoardActionsProps {
  boardId: string;
  userRole?: 'admin' | 'moderator' | 'member' | 'viewer';
  onEdit?: () => void;
  onDelete?: () => void;
  onInvite?: () => void;
  onSyncCalendar?: () => void;
  onArchive?: () => void;
  onDuplicate?: () => void;
  onSettings?: () => void;
}

const BoardActions = ({ 
  boardId, 
  userRole = 'member',
  onEdit,
  onDelete,
  onInvite,
  onSyncCalendar,
  onArchive,
  onDuplicate,
  onSettings
}: BoardActionsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const canEdit = userRole === 'admin' || userRole === 'moderator';
  const canDelete = userRole === 'admin';
  const canInvite = userRole === 'admin' || userRole === 'moderator';
  const canManage = userRole === 'admin';

  const handleAction = (action: string, callback?: () => void) => {
    if (callback) {
      callback();
    } else {
      toast({
        title: "Feature Coming Soon",
        description: `${action} functionality will be available after Supabase integration.`,
      });
    }
    setIsOpen(false);
  };

  return (
    <TooltipProvider>
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent>
            <p>Board actions</p>
          </TooltipContent>
        </Tooltip>

        <DropdownMenuContent className="w-48" align="end" sideOffset={8}>
          {canEdit && (
            <DropdownMenuItem 
              onClick={() => handleAction("Edit board", onEdit)}
              className="cursor-pointer"
            >
              <Edit className="mr-2 h-4 w-4" />
              <span>Edit Board</span>
            </DropdownMenuItem>
          )}

          <DropdownMenuItem 
            onClick={() => handleAction("Duplicate board", onDuplicate)}
            className="cursor-pointer"
          >
            <Copy className="mr-2 h-4 w-4" />
            <span>Duplicate</span>
          </DropdownMenuItem>

          {canInvite && (
            <DropdownMenuItem 
              onClick={() => handleAction("Invite members", onInvite)}
              className="cursor-pointer"
            >
              <UserPlus className="mr-2 h-4 w-4" />
              <span>Invite Members</span>
            </DropdownMenuItem>
          )}

          <DropdownMenuItem 
            onClick={() => handleAction("Sync with calendar", onSyncCalendar)}
            className="cursor-pointer"
          >
            <Calendar className="mr-2 h-4 w-4" />
            <span>Sync Calendar</span>
          </DropdownMenuItem>

          {canManage && (
            <DropdownMenuItem 
              onClick={() => handleAction("Board settings", onSettings)}
              className="cursor-pointer"
            >
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
          )}

          {canEdit && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={() => handleAction("Archive board", onArchive)}
                className="cursor-pointer"
              >
                <Archive className="mr-2 h-4 w-4" />
                <span>Archive</span>
              </DropdownMenuItem>
            </>
          )}

          {canDelete && (
            <DropdownMenuItem 
              onClick={() => handleAction("Delete board", onDelete)}
              className="cursor-pointer text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              <span>Delete Board</span>
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </TooltipProvider>
  );
};

export default BoardActions;