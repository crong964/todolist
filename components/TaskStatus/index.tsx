type StatusProps = {
  completed: string;
};

export default function TaskStatus({ completed }: StatusProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${
        completed === "1"
          ? "bg-green-100 text-green-700"
          : "bg-red-100 text-red-700"
      }`}
    >
      {completed === "1" ? "Completed" : "Not Completed"}
    </span>
  );
}
