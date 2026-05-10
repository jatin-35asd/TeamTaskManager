import {
  FiFolder,
  FiTrash2,
  FiUsers,
} from "react-icons/fi";

import { useState } from "react";

import toast from "react-hot-toast";

import {
  addMemberToProject,
} from "../../api/projectApi";

const ProjectCard = ({
  project,
  members = [],
  onDelete,
  onRefresh,
}) => {
  const [selectedMember,
    setSelectedMember] =
    useState("");

  const [assignLoading,
    setAssignLoading] =
    useState(false);

  const totalTasks =
    Number(project.total_tasks) || 0;

  const completedTasks =
    Number(
      project.completed_tasks
    ) || 0;

  const progress =
    totalTasks > 0
      ? Math.round(
          (completedTasks /
            totalTasks) *
            100
        )
      : 0;

  // ASSIGN MEMBER
  const handleAssign =
    async () => {
      try {
        if (!selectedMember) {
          return toast.error(
            "Select a member"
          );
        }

        setAssignLoading(true);

        await addMemberToProject(
          project.id,
          selectedMember
        );

        toast.success(
          "Member assigned"
        );

        setSelectedMember("");

        if (onRefresh) {
          onRefresh();
        }
      } catch (error) {
        toast.error(
          error.response?.data
            ?.message ||
            "Assignment failed"
        );
      } finally {
        setAssignLoading(false);
      }
    };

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
      {/* TOP */}
      <div className="flex items-start justify-between">
        <div className="flex gap-4">
          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-xl
              bg-blue-100
              text-blue-600
            "
          >
            <FiFolder size={22} />
          </div>

          <div>
            <h2
              className="
                text-lg
                font-semibold
                text-slate-800
              "
            >
              {project.title}
            </h2>

            <p
              className="
                mt-1
                text-sm
                text-slate-500
              "
            >
              {project.description ||
                "No description"}
            </p>
          </div>
        </div>

        <button
          onClick={() =>
            onDelete(project.id)
          }
          className="
            rounded-lg
            p-2
            text-red-500
            hover:bg-red-50
          "
        >
          <FiTrash2 size={18} />
        </button>
      </div>

      {/* STATS */}
      <div
        className="
          mt-6
          grid
          grid-cols-2
          gap-4
        "
      >
        <div
          className="
            rounded-xl
            bg-slate-50
            p-4
          "
        >
          <p
            className="
              text-sm
              text-slate-500
            "
          >
            Total Tasks
          </p>

          <h3
            className="
              mt-1
              text-2xl
              font-bold
              text-slate-800
            "
          >
            {totalTasks}
          </h3>
        </div>

        <div
          className="
            rounded-xl
            bg-slate-50
            p-4
          "
        >
          <p
            className="
              text-sm
              text-slate-500
            "
          >
            Completed
          </p>

          <h3
            className="
              mt-1
              text-2xl
              font-bold
              text-green-600
            "
          >
            {completedTasks}
          </h3>
        </div>
      </div>

      {/* PROGRESS */}
      <div className="mt-6">
        <div className="mb-2 flex justify-between">
          <span className="text-sm text-slate-600">
            Progress
          </span>

          <span className="text-sm font-semibold text-slate-700">
            {progress}%
          </span>
        </div>

        <div className="h-2 rounded-full bg-slate-200">
          <div
            className="
              h-full
              rounded-full
              bg-blue-600
            "
            style={{
              width: `${progress}%`,
            }}
          />
        </div>
      </div>

      {/* ASSIGN MEMBER */}
      <div className="mt-6">
        <p
          className="
            mb-2
            text-sm
            font-medium
            text-slate-700
          "
        >
          Assign Member
        </p>

        <div className="flex gap-3">
          <select
            value={selectedMember}
            onChange={(e) =>
              setSelectedMember(
                e.target.value
              )
            }
            className="
              flex-1
              rounded-xl
              border
              border-slate-300
              px-3
              py-2
              text-sm
            "
          >
            <option value="">
              Select Member
            </option>

            {members.map(
              (member) => (
                <option
                  key={member.id}
                  value={member.id}
                >
                  {member.name}
                </option>
              )
            )}
          </select>

          <button
            onClick={handleAssign}
            disabled={assignLoading}
            className="
              rounded-xl
              bg-blue-600
              px-4
              py-2
              text-sm
              font-medium
              text-white
            "
          >
            {assignLoading
              ? "Adding..."
              : "Add"}
          </button>
        </div>
      </div>

      {/* FOOTER */}
      <div
        className="
          mt-6
          flex
          items-center
          gap-2
          border-t
          border-slate-100
          pt-4
          text-sm
          text-slate-500
        "
      >
        <FiUsers />

        <span>
          Project Team
        </span>
      </div>
    </div>
  );
};

export default ProjectCard;