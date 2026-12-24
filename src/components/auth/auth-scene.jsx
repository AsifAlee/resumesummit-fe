import { SummitScene } from "@/components/brand/summit";
import { ScaledSheet } from "@/components/resume/resume-sheet";
import { SAMPLE_DATA } from "@/lib/sample";

const DESIGN = { template: "broadside", accent: "pine", textSize: "medium" };

/** Beside the sign-in and sign-up forms: a finished page over the ridge. */
export function AuthScene({ className }) {
  return (
    <div aria-hidden className={className}>
      <SummitScene
        className="h-full"
        ridgeClassName="max-lg:min-w-[440px]"
        pageClassName="max-lg:top-6 max-lg:max-w-[300px] sm:max-lg:max-w-[420px]"
      >
        <ScaledSheet data={SAMPLE_DATA} design={DESIGN} />
      </SummitScene>
    </div>
  );
}
