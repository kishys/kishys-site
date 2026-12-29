import { ProjectDataProps } from "@/data";

export default function StatusBadge({ status }: Pick<ProjectDataProps, "status">) {
  if (!status) return null;
  return (
    <span className="whitespace-nowrap rounded border border-accent/30 bg-accent/20 px-2 py-0.5 text-xs text-accent">
      {status === "live" ? "Live" : "In progress"}
    </span>
  );
}
