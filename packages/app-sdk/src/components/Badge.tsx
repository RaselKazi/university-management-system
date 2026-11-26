import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "success" | "warning" | "danger";
}

export const Badge = ({
  children,
  variant = "default",
}: BadgeProps) => {
  return (
    <span data-variant={variant}>
      {children}
    </span>
  );
};
