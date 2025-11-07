/* eslint-disable @typescript-eslint/no-unused-vars */
import { ReactNode, useState } from 'react';
import {
  Delete,
  Edit2,
  FileText,
  FileUp,
  Share2,
  Trash,
  User2Icon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ConfirmDeleteModal } from '@/components/ui/ConfirmDialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function DropdownMenu3({ trigger }: { trigger: ReactNode }) {
  const [openModel, setOpenModel] = useState(false);
  function handleConfirm() {
    setOpenModel(false);
  }
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
        <DropdownMenuContent className="w-[150px]" side="bottom" align="end">
          <DropdownMenuItem asChild>
            <Link to="#">
              <User2Icon className="text-primary" />{' '}
              <span className="cursor-pointer">Edit Members</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="#">
              <Edit2 className="text-primary" />{' '}
              <span className="cursor-pointer">Edit Project</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild onClick={() => setOpenModel(true)}>
            <Link to="#">
              <Trash className="text-destructive" />{' '}
              <span className="cursor-pointer">Delete Project</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmDeleteModal
        open={openModel}
        onOpenChange={setOpenModel}
        onConfirm={handleConfirm}
        title="Delete Project"
        description="Are you sure you want to delete this Project? This action is irreversable."
      />
    </>
  );
}
