export function Stars({ count }: { count: number }) {
  return (
    <span className="stars" role="img" aria-label={`${count} 颗星`}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={n <= count ? "on" : ""} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}
