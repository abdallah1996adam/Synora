"use client";

import { useAuth, SignUpButton } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function StartBuildingCta({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { isLoaded, isSignedIn } = useAuth();
  const router = useRouter();

  const button = (
    <Button
      size="lg"
      className={className}
      onClick={
        isLoaded && isSignedIn ? () => router.push("/dashboard") : undefined
      }
    >
      {children}
    </Button>
  );

  if (isLoaded && isSignedIn) return button;

  return (
    <SignUpButton
      mode="modal"
      forceRedirectUrl="/dashboard"
      fallbackRedirectUrl="/dashboard"
      signInForceRedirectUrl="/dashboard"
      signInFallbackRedirectUrl="/dashboard"
    >
      {button}
    </SignUpButton>
  );
}
