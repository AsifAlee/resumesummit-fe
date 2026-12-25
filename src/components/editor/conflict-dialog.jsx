import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useResumes } from "@/context/resumes-context";

/**
 * Asks which version to keep when a resume was also changed in another tab or
 * on another device. It has no close button: saving waits for an answer.
 */
export function ConflictDialog() {
  const { conflict, resolveConflict } = useResumes();
  if (!conflict) return null;
  return (
    <Dialog open>
      <DialogContent showCloseButton={false} className="gap-6 p-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="dialog-title">Which version do you want?</DialogTitle>
          <DialogDescription className="text-base text-muted-ink">
            “{conflict.name}” was also changed in another tab or on another device. The version you don’t pick will be
            gone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-3 sm:justify-start">
          <Button onClick={() => resolveConflict("theirs")}>Use the other one</Button>
          <Button variant="outline" onClick={() => resolveConflict("mine")}>
            Keep this one
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
