export function SplitWords({ text, start = 0.25 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span className="word" key={`${w}-${i}`}>
          <span style={{ animationDelay: `${start + i * 0.07}s` }}>{w}</span>
        </span>
      ))}
    </>
  );
}