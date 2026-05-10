const formatDate = (date) => {
  if (!date) return "No deadline";

  return new Date(date).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );
};

export default formatDate;