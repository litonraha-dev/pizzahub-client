import "server-only";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { isUserRole, UserRole } from "@/lib/role";


export async function getSession() {
  return await auth.api.getSession({
    headers: await headers(),
  });
}

export async function requireRole(expectedRole: UserRole) {
  const session = await getSession();

  if (!session) {
    redirect("/sign-in");
  }

  const role = session.user.role;

  if (!isUserRole(role) || role !== expectedRole) {
    redirect("/unauthorized");
  }

  return session;
}