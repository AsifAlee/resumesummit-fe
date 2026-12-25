import { Trash2 } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useCurrentResume } from "@/context/current-resume-context";

import { SectionHeader } from "./section-header";

/** Heading of a section the user added, with a button to remove it. */
export function CustomSectionHeader({ section, title, description }) {
  const { resume, updateData } = useCurrentResume();
  const navigate = useNavigate();

  const deleteSection = () => {
    const before = resume.data.custom;
    updateData({ custom: before.filter((c) => c.id !== section.id) });
    navigate(`/resumes/${resume.id}/details/languages`);
    toast("Section removed", {
      description: section.title || "Untitled section",
      action: { label: "Undo", onClick: () => updateData({ custom: before }) },
    });
  };

  return (
    <SectionHeader
      title={title || "New section"}
      description={description}
      action={
        <Button type="button" variant="outline" onClick={deleteSection}>
          <Trash2 /> Remove
        </Button>
      }
    />
  );
}
