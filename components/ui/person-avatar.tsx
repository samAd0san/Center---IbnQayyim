import { HijabFigure, ThobeFigure, StarMedallion } from "@/components/illustrations";
import { cn } from "@/lib/utils";

/** Faceless person in a gold-ringed medallion — used for scholars & tutors. */
export function PersonAvatar({
  gender,
  className,
  tone = "cream",
}: {
  gender: "male" | "female";
  className?: string;
  tone?: "cream" | "green";
}) {
  return (
    <div
      className={cn(
        "relative grid aspect-square place-items-center overflow-hidden rounded-full",
        tone === "green" ? "bg-primary-800" : "bg-cream",
        className,
      )}
    >
      <StarMedallion className="absolute inset-0 size-full opacity-20" color="#c39a3b" />
      <div className="absolute inset-2 rounded-full border border-secondary/30" />
      {gender === "female" ? (
        <HijabFigure className="mt-4 w-[62%] translate-y-2" />
      ) : (
        <ThobeFigure className="mt-4 w-[62%] translate-y-2" thobe="#0f5f56" />
      )}
    </div>
  );
}
