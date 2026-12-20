"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createWorkspace, updateWorkspace } from "@/actions/workspace";
import { useUpgradeDialog } from "@/components/UpgradeDialog";
import { UPGRADE_REASONS } from "@/lib/plan-limits";
import { useFetch } from "../hooks/use-fetch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useTranslate } from "@/components/LocaleProvider";

type EditableWorkspace = {
  id: string;
  name: string;
  description: string | null;
};

// Creates a workspace, or edits one when `workspace` is passed. Opens from its own `trigger`,
// or from outside via `open`/`onOpenChange` (e.g. a card's dropdown menu).
export function WorkspaceDialog({
  workspace,
  trigger,
  open,
  onOpenChange,
}: {
  workspace?: EditableWorkspace;
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const t = useTranslate();
  const isOpen = open ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {t(workspace ? "Edit workspace" : "Create a workspace")}
          </DialogTitle>
        </DialogHeader>
        {/* Mounted per open, so the fields always start from the current values. */}
        <WorkspaceForm workspace={workspace} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

function WorkspaceForm({
  workspace,
  onDone,
}: {
  workspace?: EditableWorkspace;
  onDone: () => void;
}) {
  const [name, setName] = useState(workspace?.name ?? "");
  const [description, setDescription] = useState(workspace?.description ?? "");
  const router = useRouter();
  const { fn: createWorkspaceFn, loading: creating } =
    useFetch(createWorkspace);
  const { fn: updateWorkspaceFn, loading: updating } =
    useFetch(updateWorkspace);
  const loading = creating || updating;
  const openUpgrade = useUpgradeDialog();
  const t = useTranslate();

  const handleSubmit = async () => {
    if (workspace) {
      const updated = await updateWorkspaceFn(workspace.id, name, description);
      if (updated) onDone();
      return;
    }
    const result = await createWorkspaceFn(name, description);
    if (!result) return;
    if ("limit" in result) return openUpgrade(UPGRADE_REASONS[result.limit]);
    toast.success(t("Workspace created!"), { duration: 4000 });
    onDone();
    router.refresh();
  };

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="workspace-name">{t("Name")}</Label>
        <Input
          id="workspace-name"
          placeholder={t("Q1 Marketing Launch")}
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          autoFocus
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="workspace-description">
          {t("Description")} {" "}
          <span className="text-muted-foreground">({t("optional")})</span>
        </Label>
        <Textarea
          id="workspace-description"
          placeholder={t("What's this workspace for?")}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
      </div>
      <DialogFooter>
        <Button onClick={handleSubmit} disabled={loading || !name.trim()}>
          {t(loading ? "Saving..." : workspace ? "Save" : "Create")}
        </Button>
      </DialogFooter>
    </>
  );
}
