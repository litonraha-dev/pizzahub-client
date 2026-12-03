import { redirect } from "next/navigation";
import { getSession } from "./unauthorized/page";
import { DASHBOARD_PATHS, isUserRole } from "@/lib/role";


export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/sign-in");
  }

  const role = session.user.role;

  if (!isUserRole(role)) {
    redirect("/unauthorized");
  }

  redirect(DASHBOARD_PATHS[role]);
}