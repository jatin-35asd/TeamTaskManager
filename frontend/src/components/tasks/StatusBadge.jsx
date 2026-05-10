const StatusBadge = ({
  status,
}) => {
  const styles = {
    todo: "bg-slate-100 text-slate-700",

    "in-progress":
      "bg-amber-100 text-amber-700",

    completed:
      "bg-emerald-100 text-emerald-700",
  };

  return (
    <span
      className={`
        rounded-full
        px-3
        py-1
        text-xs
        font-medium
        capitalize
        ${styles[status]}
      `}
    >
      {status}
    </span>
  );
};

export default StatusBadge;