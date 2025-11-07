/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { RiCheckboxCircleFill } from '@remixicon/react';
import { AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Alert, AlertIcon, AlertTitle } from './alert';

interface ConfirmDeleteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  loading?: boolean;
  successMessage?: string;
}

export function ConfirmDeleteModal({
  open,
  onOpenChange,
  onConfirm,
  title = 'Delete Member',
  description = 'Are you sure you want to delete this member? This action is irreversible.',
  loading = false,
  successMessage = 'Deletion Successful',
}: ConfirmDeleteModalProps) {
  const handleConfirm = async () => {
    onConfirm();
    onOpenChange(false);

    toast.custom(
      (t) => (
        <Alert
          variant="success"
          icon="success"
          close={false}
          onClose={() => toast.dismiss(t)}
        >
          <AlertIcon>
            <RiCheckboxCircleFill className="size-5" />
          </AlertIcon>
          <AlertTitle>{successMessage}</AlertTitle>
        </Alert>
      ),
      { position: 'top-right' },
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="
          sm:max-w-md
          p-6
          rounded-xl
          border border-border
          shadow-sm
          bg-card
        "
      >
        {/* Header */}
        <DialogHeader>
          <div className="flex items-start gap-2.5 ">
            <AlertTriangle className="text-destructive w-5 h-5 shrink-0" />
            <DialogTitle className="text-base font-semibold leading-none">
              {title}
            </DialogTitle>
          </div>
          <DialogDescription className="text-sm text-muted-foreground py-2 mb-3">
            {description}
          </DialogDescription>
        </DialogHeader>

        {/* Footer */}
        <DialogFooter className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={loading}
            className="min-w-[90px] pt-0"
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleConfirm}
            disabled={loading}
            className="min-w-[90px] pt-0"
          >
            {loading ? 'Deleting…' : 'Delete'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
