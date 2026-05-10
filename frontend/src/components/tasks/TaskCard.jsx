import {
  FiCalendar,
  FiTrash2,
} from "react-icons/fi";

import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";

const TaskCard = ({
  task,
  isAdmin,
  onDelete,
  onStatusChange,
}) => {
  return (
    <div
      className="
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
      "
    >
      {/* HEADER */}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3
            className="
              text-lg
              font-semibold
              text-slate-800
            "
          >
            {task?.title || "Untitled Task"}
          </h3>

          <p
            className="
              mt-2
              text-sm
              text-slate-500
            "
          >
            {task?.description ||
              "No description"}
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() =>
              onDelete(task.id)
            }
            className="
              rounded-lg
              p-2
              text-red-500
              transition
              hover:bg-red-50
            "
          >
            <FiTrash2 size={18} />
          </button>
        )}
      </div>

      {/* RELATIONAL INFO */}
      <div className="mt-5 space-y-2">
        <div
          className="
            flex
            items-center
            justify-between
            rounded-xl
            bg-slate-50
            px-4
            py-3
          "
        >
          <span
            className="
              text-sm
              font-medium
              text-slate-600
            "
          >
            Project
          </span>

          <span
            className="
              text-sm
              text-slate-800
            "
          >
            {task?.project_name ||
              "No Project"}
          </span>
        </div>

        <div
          className="
            flex
            items-center
            justify-between
            rounded-xl
            bg-slate-50
            px-4
            py-3
          "
        >
          <span
            className="
              text-sm
              font-medium
              text-slate-600
            "
          >
            Assigned To
          </span>

          <span
            className="
              text-sm
              text-slate-800
            "
          >
            {task?.assigned_to_name ||
              "Unassigned"}
          </span>
        </div>
      </div>

      {/* BADGES */}
      <div className="mt-5 flex gap-3">
        <StatusBadge
          status={
            task?.status || "todo"
          }
        />

        <PriorityBadge
          priority={
            task?.priority ||
            "medium"
          }
        />
      </div>

      {/* FOOTER */}
      <div
        className="
          mt-6
          flex
          items-center
          justify-between
        "
      >
        <div
          className="
            flex
            items-center
            gap-2
            text-sm
            text-slate-500
          "
        >
          <FiCalendar />

          <span>
            {task?.due_date
              ? new Date(
                  task.due_date
                ).toLocaleDateString()
              : "No deadline"}
          </span>
        </div>

        {/* MEMBER STATUS UPDATE */}
        {!isAdmin && (
          <select
            value={
              task?.status || "todo"
            }
            onChange={(e) =>
              onStatusChange(
                task.id,
                e.target.value
              )
            }
            className="
              rounded-lg
              border
              border-slate-300
              px-3
              py-2
              text-sm
              outline-none
              focus:border-blue-500
            "
          >
            <option value="todo">
              Todo
            </option>

            <option value="in-progress">
              In Progress
            </option>

            <option value="completed">
              Completed
            </option>
          </select>
        )}
      </div>
    </div>
  );
};

export default TaskCard;