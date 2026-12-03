import type { ReactNode } from "react";
import { requireRole } from "../unauthorized/page";
import { USER_ROLES } from "@/lib/role";
import DashboardSidebar from "@/components/ui/dashboard/DashboardSidebar";


export default async function VendorLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireRole(USER_ROLES.VENDOR);

  return (
    <div className="flex min-h-screen">
      <DashboardSidebar role={USER_ROLES.VENDOR} />

      <main className="flex-1 p-6">
        {children}
      </main>
    </div>
  );
}