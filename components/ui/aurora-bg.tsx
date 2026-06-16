export default function AuroraBackground({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-20 overflow-hidden ${className ?? ""}`}>
      <div className="aurora-layer aurora-blob-a" />
      <div className="aurora-layer aurora-blob-b" />
      <div className="aurora-layer aurora-blob-c" />
    </div>
  );
}
