type ProgressBarProps = {
  progress: number | null;
  label: string;
  tooltip?: string;
};

export const ProgressBar = ({ progress, label, tooltip }: ProgressBarProps) => {
  if (progress === null) return null;

  return (
    <div className="group relative w-full">
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1.5 w-full overflow-hidden rounded-full bg-gray-400 cursor-pointer"
      >
        <div className="h-full bg-green" style={{ width: `${progress}%` }} />
      </div>
      {tooltip && (
        <p className="pointer-events-none absolute bottom-full left-0 mb-1 hidden whitespace-nowrap rounded bg-stone px-2 py-1 text-xs group-hover:block">
          {tooltip}
        </p>
      )}
    </div>
  );
};
