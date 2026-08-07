interface EmptyStateProps {
  title?: string;
  description?: string;
}

export const EmptyState = ({
  title = "No data found",
  description = "There is nothing to display yet.",
}: EmptyStateProps) => {
  return (
    <section role="status">
      <h3>{title}</h3>
      <p>{description}</p>
    </section>
  );
};
