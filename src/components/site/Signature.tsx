type SignatureProps = {
  /** One entry per line. The final line receives the gold full stop. */
  lines: string[];
  size?: "xl" | "lg" | "md";
  classNames?: string;
  /** Renders the first line as outlined type. */
  outlineFirst?: boolean;
};

const sizeClass = {
  xl: "signature-xl",
  lg: "signature-lg",
  md: "signature-md",
} as const;

/**
 * The MUHAMMAD IBSAM signature treatment: tight uppercase display type, an
 * outlined first line, a solid second line and a gold full stop. Characters are
 * individually addressable so the hero can stagger them without layout shift.
 */
export default function Signature({
  lines,
  size = "xl",
  classNames = "",
  outlineFirst = true,
}: SignatureProps) {
  const rows = lines.filter((line) => line.trim().length > 0);
  const safeRows = rows.length > 0 ? rows : ["MUHAMMAD", "IBSAM"];

  return (
    <span className={`signature ${sizeClass[size]} ${classNames}`}>
      {safeRows.map((line, lineIndex) => (
        <span key={`${line}-${lineIndex}`} className="signature-line" aria-hidden>
          {Array.from(line.toUpperCase()).map((character, characterIndex) => (
            <span
              key={`${character}-${characterIndex}`}
              className={`signature-char ${
                outlineFirst && lineIndex === 0 ? "signature-char-outline" : ""
              }`}
              style={{ "--char-index": characterIndex } as React.CSSProperties}
            >
              {character === " " ? "\u00A0" : character}
            </span>
          ))}
          {lineIndex === safeRows.length - 1 ? (
            <span className="signature-dot" aria-hidden>
              .
            </span>
          ) : null}
        </span>
      ))}
      <span className="sr-only">
        {safeRows.join(" ")}
        {size === "xl" ? " — full-stack web developer" : ""}
      </span>
    </span>
  );
}
