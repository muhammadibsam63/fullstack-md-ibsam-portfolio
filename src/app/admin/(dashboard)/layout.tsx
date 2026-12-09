import { redirect } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata = {
  title: "Command Center",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const unread = await db.message
    .count({ where: { read: false, archived: false } })
    .catch(() => 0);

  return (
    <div className="min-h-screen bg-bg lg:flex">
      <AdminSidebar email={session.email} unread={unread} />
      <div className="min-w-0 flex-1">
        <main className="px-5 py-8 md:px-8 md:py-10">{children}</main>
      </div>
    </div>
  );
}
