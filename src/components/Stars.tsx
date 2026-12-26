import { useText } from "./Ui.tsx";
import { starLabel } from "../../content/rewardCopy.ts";

export function Stars({ count }: { count: number }) {
  const text = useText();
  const countLabel = starLabel(count);
  return (
    <span className="stars" role="img" aria-label={text(countLabel.zh, countLabel.en, countLabel.vi)}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={n <= count ? "on" : ""} aria-hidden="true">
          {n <= count ? "★" : "☆"}
        </span>
      ))}
    </span>
  );
}
