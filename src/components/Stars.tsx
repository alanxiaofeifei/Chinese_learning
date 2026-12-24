import { starLabel } from "../../content/rewardCopy.ts";

export function Stars({ count }: { count: number }) {
  return (
    <span className="stars" role="img" aria-label={starLabel(count)}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={n <= count ? "on" : ""} aria-hidden="true">
          {n <= count ? "★" : "☆"}
        </span>
      ))}
    </span>
  );
}
