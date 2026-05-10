import { useState } from "react";

const CreateProjectModal = ({
  open,
  onClose,
  onCreate,
}) => {
  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
      deadline: "",
    });

  const [loading, setLoading] =
    useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.value,
    }));
  };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const success =
        await onCreate(formData);

      if (success) {
        onClose();

        setFormData({
          title: "",
          description: "",
          deadline: "",
        });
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
          max-w-lg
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
          Create Project
        </h2>

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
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
              Project Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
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
              value={
                formData.description
              }
              onChange={handleChange}
              rows="4"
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
            />
          </div>

          {/* DEADLINE */}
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
              Deadline
            </label>

            <input
              type="date"
              name="deadline"
              value={
                formData.deadline
              }
              onChange={handleChange}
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
            />
          </div>

          {/* ACTIONS */}
          <div className="flex justify-end gap-3">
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
              "
            >
              {loading
                ? "Creating..."
                : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProjectModal;