import { ConflictDialog } from "@/components/editor/conflict-dialog";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/auth-context";
import { ResumesProvider } from "@/context/resumes-context";

export function Providers({ children }) {
  return (
    <AuthProvider>
      <ResumesProvider>
        <TooltipProvider>
          {children}
          <ConflictDialog />
          <Toaster position="top-center" theme="light" richColors={false} />
        </TooltipProvider>
      </ResumesProvider>
    </AuthProvider>
  );
}
