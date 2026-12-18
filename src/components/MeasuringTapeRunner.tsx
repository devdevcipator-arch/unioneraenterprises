import Image from "next/image";

/**
 * A measuring tape that slides across the full width of its (relative,
 * overflow-clipped) parent and wraps round like the snake game: it leaves one
 * edge completely, then comes back in from the opposite edge.
 *
 * The track is the parent's width plus one tape length, and the tape sits just
 * past the track's left end, so sliding the track by 100% of its own width
 * carries the tape from fully off one side to fully off the other.
 * Reduced motion: the tape rests in the middle of the screen.
 */
export default function MeasuringTapeRunner({
  direction,
  className = "",
}: {
  /** "ltr" enters from the left, "rtl" enters from the right. */
  direction: "ltr" | "rtl";
  /** Vertical placement, e.g. "top-3" or "bottom-3". */
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={`shop-tape pointer-events-none absolute left-0 z-0 h-[var(--tape-h)] w-[calc(100%+var(--tape-w))] ${
        direction === "ltr" ? "shop-tape-ltr" : "shop-tape-rtl"
      } ${className}`}
    >
      <div className="absolute right-full top-0 h-full w-[var(--tape-w)]">
        <Image
          src="/images/tape-runner.svg"
          alt=""
          fill
          sizes="(max-width: 1163px) 640px, 55vw"
          className="object-contain select-none"
        />
      </div>
    </div>
  );
}
