const ConfirmModal = ({
  open,
  onClose,
  onConfirm,
  title,
  message,
  loading,
}) => {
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
            text-lg
            font-semibold
            text-slate-800
          "
        >
          {title}
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          {message}
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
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
            onClick={onConfirm}
            disabled={loading}
            className="
              rounded-xl
              bg-red-600
              px-5
              py-2.5
              text-sm
              font-medium
              text-white
            "
          >
            {loading
              ? "Deleting..."
              : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;