const SubmitButton = ({
  text,
  loading,
}) => {
  return (
    <button
      type="submit"
      disabled={loading}
      className="
        w-full
        rounded-xl
        bg-blue-600
        px-4
        py-3
        text-sm
        font-semibold
        text-white
        transition
        hover:bg-blue-700
        disabled:cursor-not-allowed
        disabled:opacity-70
      "
    >
      {loading
        ? "Please wait..."
        : text}
    </button>
  );
};

export default SubmitButton;