import {
  WorkspaceCard,
  type WorkspaceCardData,
} from "../../../components/WorkspaceCard";
import { WorkspaceCardActions } from "@/components/WorkspaceCardActions";
import type { Locale } from "@/lib/translations";

export function RecentWorkspaces({
  workspaces,
  locale,
}: {
  workspaces: WorkspaceCardData[];
  locale: Locale;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {workspaces.map((workspace) => (
        <WorkspaceCard
          key={workspace.id}
          workspace={workspace}
          locale={locale}
          showStatus
          actions={<WorkspaceCardActions workspace={workspace} />}
        />
      ))}
    </div>
  );
}
