import type { ReactNode } from "react";
import { requireRole } from "../unauthorized/page";
import { USER_ROLES } from "@/lib/role";
import DashboardSidebar from "@/components/ui/dashboard/DashboardSidebar";


export default async function CustomerLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireRole(USER_ROLES.CUSTOMER);

  return (
    <div className="flex min-h-screen">
      <DashboardSidebar role={USER_ROLES.CUSTOMER} />

      <main className="flex-1 p-6">
        {children}
      </main>
    </div>
  );
}