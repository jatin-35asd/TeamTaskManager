const PriorityBadge = ({
  priority,
}) => {
  const styles = {
    low: "bg-blue-100 text-blue-700",

    medium:
      "bg-amber-100 text-amber-700",

    high: "bg-red-100 text-red-700",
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
        ${styles[priority]}
      `}
    >
      {priority}
    </span>
  );
};

export default PriorityBadge;