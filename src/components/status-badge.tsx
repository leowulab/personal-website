// import type { ProjectStatus } from "@/data/projects";

// export function StatusBadge({ status }: { status: ProjectStatus }) {
//   const dot = status === "Completed" ? "bg-emerald-500" : "bg-amber-500";

//   return (
//     <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">
//       <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
//       {status}
//     </span>
//   );
// }


import type { ProjectStatus } from "@/data/projects";

const statusStyles: Record<
  ProjectStatus,
  {
    badge: string;
    dot: string;
  }
> = {
  Planned: {
    badge: "bg-orange-500/15 text-orange-600 border-orange-500/30",
    dot: "bg-orange-500",
  },
  "In Progress": {
    badge: "bg-blue-500/15 text-blue-600 border-blue-500/30",
    dot: "bg-blue-500",
  },
  Completed: {
    badge: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30",
    dot: "bg-emerald-500",
  },
};

export function StatusBadge({
  status,
}: {
  status: ProjectStatus;
}) {
  const styles = statusStyles[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs ${styles.badge}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${styles.dot}`}
      />
      {status}
    </span>
  );
}
