export const formatDate = (dateString) => {
  const date = new Date(dateString);

  return date.toLocaleDateString("en-PK", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};