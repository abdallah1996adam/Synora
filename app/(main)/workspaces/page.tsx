import { redirect } from "next/navigation";
import { Plus } from "lucide-react";
import { checkUser } from "@/actions/check-user";
import { prisma } from "@/lib/prisma";
import { getWorkspaceScope } from "@/lib/workspace-scope";
import { withLastActivity, workspaceCardSelect } from "@/lib/workspace-status";
import { Button } from "@/components/ui/button";
import { WorkspaceDialog } from "@/components/WorkspaceDialog";
import { WorkSpaceBoard } from "./_components/WorkSpaceBoard";
import { getServerLocale } from "@/lib/server-locale";
import { translate } from "@/lib/translations";

export default async function WorkspacesPage() {
  const locale = await getServerLocale();
  const t = (text: string) => translate(locale, text);
  const user = await checkUser();
  if (!user) redirect("/sign-in");

  const { orgName, where } = await getWorkspaceScope(user.id);
  const workspaces = await prisma.workspace.findMany({
    where,
    select: { ...workspaceCardSelect, position: true },
    orderBy: { position: "asc" },
  });

  return (
    <div className="p-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{orgName}</p>
          <h1 className="text-2xl font-semibold">{t("All workspaces")}</h1>
        </div>
        <WorkspaceDialog
          trigger={
            <Button className="gap-2">
              <Plus className="size-4" />
              {t("New workspace")}
            </Button>
          }
        />
      </div>

      {workspaces.length === 0 ? (
        <p className="rounded-xl border border-dashed border-white/10 py-16 text-center text-sm text-muted-foreground">
          {t("No workspaces yet. Start one from the dashboard or with New workspace.")}
        </p>
      ) : (
        <WorkSpaceBoard
          workspaces={workspaces.map(withLastActivity)}
          locale={locale}
        />
      )}
    </div>
  );
}
