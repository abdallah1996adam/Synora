import "server-only";

import { prisma } from "@/lib/generated/prisma";
import { currentUser } from "@clerk/nextjs/server";

export async function checkUser() {
  const clerkUser = await currentUser();
  if (!clerkUser) return null;

  const email = clerkUser.emailAddresses[0]?.emailAddress;
  if (!email) return null;

  const name =
    `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim() || null;

  return prisma.user.upsert({
    where: { clerkId: clerkUser.id },
    update: {
      email,
      name,
      imageUrl: clerkUser.imageUrl,
    },
    create: {
      clerkId: clerkUser.id,
      email,
      name,
      imageUrl: clerkUser.imageUrl,
    },
  });
}
