const StatCard = ({
  title,
  value,
  icon,
  color,
}) => {
  return (
    <div
      className="
        rounded-2xl
        bg-white
        p-6
        shadow-sm
      "
    >
      <div className="flex items-center justify-between">
        {/* TEXT */}
        <div>
          <p
            className="
              text-sm
              font-medium
              text-slate-500
            "
          >
            {title}
          </p>

          <h3
            className="
              mt-2
              text-3xl
              font-bold
              text-slate-800
            "
          >
            {value}
          </h3>
        </div>

        {/* ICON */}
        <div
          className={`
            rounded-2xl
            p-4
            text-white
            ${color}
          `}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;