import { UserRole } from "@/lib/role";
import Link from "next/link";


const sidebarItems = {
  customer: [
    { label: "Overview", href: "/dashboard/customer" },
    { label: "My Bookings", href: "/dashboard/customer/bookings" },
    { label: "Profile", href: "/dashboard/customer/profile" },
  ],
  vendor: [
    { label: "Overview", href: "/dashboard/vendor" },
    { label: "Manage Services", href: "/dashboard/vendor/services" },
    { label: "Bookings", href: "/dashboard/vendor/bookings" },
    { label: "Profile", href: "/dashboard/vendor/profile" },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin" },
    { label: "Manage Users", href: "/dashboard/admin/users" },
    { label: "Manage Vendors", href: "/dashboard/admin/vendors" },
    { label: "All Bookings", href: "/dashboard/admin/bookings" },
  ],
};

export default function DashboardSidebar({
  role,
}: {
  role: UserRole;
}) {
  return (
    <aside className="min-h-screen w-64 border-r p-5">
      <h2 className="mb-8 text-xl font-bold capitalize">
        {role} Panel
      </h2>

      <nav className="flex flex-col gap-2">
        {sidebarItems[role].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-lg px-4 py-3 hover:bg-muted"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}