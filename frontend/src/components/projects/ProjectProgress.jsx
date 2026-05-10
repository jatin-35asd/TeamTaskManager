const ProjectProgress = ({
  completed,
  total,
}) => {
  const progress =
    total === 0
      ? 0
      : Math.round(
          (completed / total) * 100
        );

  return (
    <div className="space-y-2">
      {/* LABEL */}
      <div className="flex items-center justify-between">
        <p
          className="
            text-sm
            font-medium
            text-slate-600
          "
        >
          Progress
        </p>

        <p
          className="
            text-sm
            font-semibold
            text-slate-700
          "
        >
          {progress}%
        </p>
      </div>

      {/* BAR */}
      <div
        className="
          h-2
          overflow-hidden
          rounded-full
          bg-slate-200
        "
      >
        <div
          style={{
            width: `${progress}%`,
          }}
          className="
            h-full
            rounded-full
            bg-blue-600
          "
        />
      </div>
    </div>
  );
};

export default ProjectProgress;