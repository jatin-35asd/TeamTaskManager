import { useEffect, useState } from "react";

const CreateTaskModal = ({
  open,
  onClose,
  onCreate,
  projects,
  members,
}) => {
  const [loading, setLoading] =
    useState(false);

  const [filteredMembers,
    setFilteredMembers] =
    useState([]);

  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
      priority: "medium",
      status: "todo",
      due_date: "",
      project_id: "",
      assigned_to: "",
    });

  // FILTER MEMBERS WHEN PROJECT CHANGES
  useEffect(() => {
    if (!formData.project_id) {
      setFilteredMembers([]);
      return;
    }

    // OPTIONAL:
    // later can filter only assigned members

    setFilteredMembers(members);
  }, [
    formData.project_id,
    members,
  ]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.value,
    }));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      priority: "medium",
      status: "todo",
      due_date: "",
      project_id: "",
      assigned_to: "",
    });
  };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        ...formData,

        project_id: Number(
          formData.project_id
        ),

        assigned_to: Number(
          formData.assigned_to
        ),
      };

      console.log(
        "TASK PAYLOAD:",
        payload
      );

      const success =
        await onCreate(payload);

      if (success) {
        resetForm();

        onClose();
      }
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
          max-w-2xl
          rounded-2xl
          bg-white
          p-6
          shadow-xl
        "
      >
        {/* HEADER */}
        <div className="mb-6">
          <h2
            className="
              text-2xl
              font-bold
              text-slate-800
            "
          >
            Create Task
          </h2>

          <p
            className="
              mt-1
              text-sm
              text-slate-500
            "
          >
            Assign tasks under
            projects to team
            members
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* TITLE */}
          <div>
            <label
              className="
                mb-2
                block
                text-sm
                font-medium
                text-slate-700
              "
            >
              Task Title
            </label>

            <input
              type="text"
              name="title"
              value={
                formData.title
              }
              onChange={
                handleChange
              }
              placeholder="Enter task title"
              required
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                px-4
                py-3
                text-sm
                outline-none
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-100
              "
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label
              className="
                mb-2
                block
                text-sm
                font-medium
                text-slate-700
              "
            >
              Description
            </label>

            <textarea
              name="description"
              rows="4"
              value={
                formData.description
              }
              onChange={
                handleChange
              }
              placeholder="Task description"
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                px-4
                py-3
                text-sm
                outline-none
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-100
              "
            />
          </div>

          {/* PROJECT + MEMBER */}
          <div className="grid gap-5 md:grid-cols-2">
            {/* PROJECT */}
            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  font-medium
                  text-slate-700
                "
              >
                Project
              </label>

              <select
                name="project_id"
                value={
                  formData.project_id
                }
                onChange={
                  handleChange
                }
                required
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-300
                  px-4
                  py-3
                  text-sm
                  outline-none
                  focus:border-blue-500
                "
              >
                <option value="">
                  Select Project
                </option>

                {projects.map(
                  (project) => (
                    <option
                      key={
                        project.id
                      }
                      value={
                        project.id
                      }
                    >
                      {
                        project.title
                      }
                    </option>
                  )
                )}
              </select>
            </div>

            {/* MEMBER */}
            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  font-medium
                  text-slate-700
                "
              >
                Assign Member
              </label>

              <select
                name="assigned_to"
                value={
                  formData.assigned_to
                }
                onChange={
                  handleChange
                }
                required
                disabled={
                  !formData.project_id
                }
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-300
                  px-4
                  py-3
                  text-sm
                  outline-none
                  focus:border-blue-500
                  disabled:bg-slate-100
                "
              >
                <option value="">
                  Select Member
                </option>

                {filteredMembers.map(
                  (member) => (
                    <option
                      key={
                        member.id
                      }
                      value={
                        member.id
                      }
                    >
                      {member.name}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          {/* PRIORITY + STATUS */}
          <div className="grid gap-5 md:grid-cols-2">
            {/* PRIORITY */}
            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  font-medium
                  text-slate-700
                "
              >
                Priority
              </label>

              <select
                name="priority"
                value={
                  formData.priority
                }
                onChange={
                  handleChange
                }
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-300
                  px-4
                  py-3
                  text-sm
                "
              >
                <option value="low">
                  Low
                </option>

                <option value="medium">
                  Medium
                </option>

                <option value="high">
                  High
                </option>
              </select>
            </div>

            {/* STATUS */}
            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  font-medium
                  text-slate-700
                "
              >
                Status
              </label>

              <select
                name="status"
                value={
                  formData.status
                }
                onChange={
                  handleChange
                }
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-300
                  px-4
                  py-3
                  text-sm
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
            </div>
          </div>

          {/* DUE DATE */}
          <div>
            <label
              className="
                mb-2
                block
                text-sm
                font-medium
                text-slate-700
              "
            >
              Due Date
            </label>

            <input
              type="date"
              name="due_date"
              value={
                formData.due_date
              }
              onChange={
                handleChange
              }
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                px-4
                py-3
                text-sm
              "
            />
          </div>

          {/* ACTIONS */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="
                rounded-xl
                border
                border-slate-300
                px-5
                py-2.5
                text-sm
                font-medium
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="
                rounded-xl
                bg-blue-600
                px-5
                py-2.5
                text-sm
                font-medium
                text-white
                hover:bg-blue-700
                disabled:opacity-70
              "
            >
              {loading
                ? "Creating..."
                : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTaskModal;