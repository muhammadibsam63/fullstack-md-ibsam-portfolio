/**
 * A light, automatic 3D scene: a rotating wireframe cube built from CSS
 * transforms. No WebGL, no pointer interaction — motion only.
 */
export default function LoginScene() {
  const faces = [
    "translateZ(70px)",
    "rotateY(180deg) translateZ(70px)",
    "rotateY(90deg) translateZ(70px)",
    "rotateY(-90deg) translateZ(70px)",
    "rotateX(90deg) translateZ(70px)",
    "rotateX(-90deg) translateZ(70px)",
  ];

  return (
    <div
      className="relative flex h-[220px] items-center justify-center border border-line bg-[#070707]"
      style={{ perspective: "800px" }}
      aria-hidden
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-40" />
      <div
        className="relative h-[140px] w-[140px] animate-spin [animation-duration:22s]"
        style={{ transformStyle: "preserve-3d" }}
      >
        {faces.map((transform) => (
          <div
            key={transform}
            className="absolute inset-0 border border-accent/45 bg-accent/[0.025]"
            style={{ transform }}
          />
        ))}
        <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 bg-accent shadow-[0_0_18px_rgba(255,214,0,0.85)]" />
      </div>
      <p className="absolute bottom-3 left-3 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
        Secure session / 08h
      </p>
      <p className="absolute bottom-3 right-3 font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
        Auth required
      </p>
    </div>
  );
}
