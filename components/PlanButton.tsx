import Link from "next/link";
import { Button } from "@/components/ui/button";

export function PlanButton() {
  return (
    <Button asChild size="sm">
      <Link href="/#pricing">Upgrade</Link>
    </Button>
  );
}
