export default function ProgressCircle({ progress }: { progress: number }) {
  return (
    <div
      className="relative size-20 rounded-full flex items-center justify-center max-md:size-10"
      style={{
        background: `conic-gradient(#5044E5 ${progress}%, #E5E7EB ${progress}%)`,
      }}
    >
      <div className="absolute inset-2 max-md:inset-1.5 rounded-full bg-brand-tertiary flex items-center justify-center">
        <span className="text-sm font-semibold max-md:text-xs">{progress}%</span>
      </div>
    </div>
  );
}