import { FileText, LogIn, LogOut, UserPlus } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/context/auth-context";
import { initials } from "@/lib/format";

/** Initials button that opens the account menu. */
export function UserMenu() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Account menu"
        className="flex size-9 items-center justify-center rounded-full bg-sky text-[13px] font-semibold text-ink outline-none hover:brightness-95 focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {initials(user.name)}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col gap-0.5 py-2">
            <span className="text-sm font-medium text-ink">{user.name}</span>
            <span className="truncate text-xs font-normal text-muted-ink">{user.isGuest ? "Saved in this browser only" : user.email}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => navigate("/resumes")}>
          <FileText /> My resumes
        </DropdownMenuItem>
        {user.isGuest ? (
          <>
            <DropdownMenuItem onClick={() => navigate("/sign-up")}>
              <UserPlus /> Create an account
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate("/sign-in")}>
              <LogIn /> Sign in
            </DropdownMenuItem>
          </>
        ) : (
          <DropdownMenuItem
            onClick={() => {
              signOut();
              toast("You’re signed out", { description: "See you next time." });
              navigate("/sign-in", { replace: true });
            }}
          >
            <LogOut /> Sign out
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
