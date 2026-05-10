import { useState } from "react";

const AssignMemberModal = ({
  open,
  onClose,
  members,
  onAssign,
}) => {
  const [selectedUser,
    setSelectedUser] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleAssign =
    async () => {
      if (!selectedUser) return;

      try {
        setLoading(true);

        await onAssign(
          selectedUser
        );

        onClose();
      } finally {
        setLoading(false);
      }
    };

  if (!open) return null;

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/40
        px-4
      "
    >
      <div
        className="
          w-full
          max-w-md
          rounded-2xl
          bg-white
          p-6
        "
      >
        <h2
          className="
            text-xl
            font-semibold
            text-slate-800
          "
        >
          Assign Member
        </h2>

        <div className="mt-6">
          <select
            value={selectedUser}
            onChange={(e) =>
              setSelectedUser(
                e.target.value
              )
            }
            className="
              w-full
              rounded-xl
              border
              border-slate-300
              px-4
              py-3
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
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="
              rounded-xl
              border
              border-slate-300
              px-5
              py-2.5
            "
          >
            Cancel
          </button>

          <button
            onClick={
              handleAssign
            }
            disabled={loading}
            className="
              rounded-xl
              bg-blue-600
              px-5
              py-2.5
              font-medium
              text-white
            "
          >
            {loading
              ? "Assigning..."
              : "Assign"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssignMemberModal;