type FormMessageProps = {
  message?: string | null;
  variant?: "error" | "success" | "info";
};

export const FormMessage = ({
  message,
  variant = "error",
}: FormMessageProps) => {
  if (!message) return null;

  const colorClass =
    variant === "error"
      ? "text-red-500"
      : variant === "success"
      ? "text-green-500"
      : "text-blue-500";

  return <p className={`text-sm mt-1 ${colorClass}`}>{message}</p>;
};
