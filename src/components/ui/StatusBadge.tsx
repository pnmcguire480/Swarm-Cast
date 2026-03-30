interface StatusBadgeProps {
  status: "safe" | "warning" | "danger" | "info" | "offline" | "synced";
  children: React.ReactNode;
}

const statusStyles: Record<StatusBadgeProps["status"], string> = {
  safe: "bg-green-100 text-green-800",
  warning: "bg-amber-100 text-amber-800",
  danger: "bg-red-100 text-red-800",
  info: "bg-blue-100 text-blue-800",
  offline: "bg-stone-100 text-stone-600",
  synced: "bg-green-100 text-green-800",
};

export function StatusBadge({ status, children }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[status]}`}
    >
      {children}
    </span>
  );
}
