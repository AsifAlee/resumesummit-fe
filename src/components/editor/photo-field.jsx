import { Loader2, Upload, UserRound } from "lucide-react";
import { Link } from "react-router";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { useCurrentResume } from "@/context/current-resume-context";
import { TEMPLATES } from "@/lib/constants";
import { PHOTO_TYPES, PhotoError, preparePhoto } from "@/lib/photo";

const listFormat = new Intl.ListFormat("en", { type: "conjunction" });
const PHOTO_TEMPLATE_NAMES = listFormat.format(TEMPLATES.filter((t) => t.photo).map((t) => t.name));

/** Upload, replace or remove the photo used by the photo templates. */
export function PhotoField() {
  const { resume, updateData } = useCurrentResume();
  const inputRef = React.useRef(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState(null);
  const photo = resume.data.photo;
  const template = TEMPLATES.find((t) => t.id === resume.design.template);

  const onFile = async (file) => {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      updateData({ photo: await preparePhoto(file) });
    } catch (e) {
      setError(e instanceof PhotoError ? e.message : "The photo didn’t upload. Try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div role="group" aria-labelledby="photo-label" className="flex items-center gap-4">
      <span className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-control bg-mint text-muted-ink">
        {photo ? (
          <img src={photo} alt="Your photo" className="size-full object-cover" />
        ) : (
          <UserRound className="size-8" aria-hidden />
        )}
      </span>
      <div className="flex min-w-0 flex-col gap-1.5">
        <span id="photo-label" className="text-sm leading-5 font-medium text-ink">
          Photo (optional)
        </span>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="md"
            disabled={busy}
            aria-describedby="photo-desc"
            onClick={() => inputRef.current?.click()}
          >
            {busy ? <Loader2 className="animate-spin" /> : <Upload />}
            {photo ? "Change photo" : "Upload photo"}
          </Button>
          {photo && (
            <Button
              type="button"
              variant="quiet"
              size="md"
              onClick={() => {
                setError(null);
                updateData({ photo: undefined });
              }}
            >
              Remove
            </Button>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={PHOTO_TYPES.join(",")}
          hidden
          aria-label="Photo file"
          onChange={(e) => {
            void onFile(e.target.files?.[0]);
            // Lets the same file be picked again after removing it.
            e.target.value = "";
          }}
        />
        {error ? (
          <p id="photo-desc" role="alert" className="text-[13px] leading-[18px] text-destructive">
            {error}
          </p>
        ) : (
          <p id="photo-desc" className="text-[13px] leading-[18px] text-muted-ink">
            {photo && !template?.photo ? (
              <>
                The {template?.name} template doesn’t show photos.{" "}
                <Link to={`/resumes/${resume.id}/template`} className="font-medium text-pine hover:underline">
                  Choose one that does
                </Link>
              </>
            ) : (
              `Shown in the ${PHOTO_TEMPLATE_NAMES} templates.`
            )}
          </p>
        )}
      </div>
    </div>
  );
}
