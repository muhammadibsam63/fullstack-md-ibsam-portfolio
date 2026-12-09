"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, FolderKanban, Wrench, Route, Inbox, Image as ImageIcon,
  FileText, ExternalLink, LogOut, Command, UserRound, FileDown, Settings, Activity,
  FlaskConical, Award,
} from "lucide-react";
import { logoutAction } from "@/app/admin/actions";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/skills", label: "Skills", icon: Wrench },
  { href: "/admin/experience", label: "Experience", icon: Route },
  { href: "/admin/certifications", label: "Certifications", icon: Award },
  { href: "/admin/lab", label: "Lab", icon: FlaskConical },
  { href: "/admin/messages", label: "Messages", icon: Inbox },
  { href: "/admin/media", label: "Media Library", icon: ImageIcon },
  { href: "/admin/content", label: "Content Studio", icon: FileText },
  { href: "/admin/profile", label: "Profile Management", icon: UserRound },
  { href: "/admin/cv", label: "CV Management", icon: FileDown },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/activity", label: "Activity Logs", icon: Activity },
];

export default function AdminSidebar({
  email,
  unread,
}: {
  email: string;
  unread: number;
}) {
  const pathname = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col justify-between border-b border-line bg-[#070707] lg:h-screen lg:w-[248px] lg:border-b-0 lg:border-r lg:sticky lg:top-0">
      <div>
        <div className="flex items-center gap-2 border-b border-line px-5 py-5">
          <Command size={15} className="text-accent" aria-hidden />
          <div>
            <p className="font-display text-[15px] leading-none text-ink">IBSAM® TECH</p>
            <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.24em] text-muted">
              Command center
            </p>
          </div>
        </div>

        <nav className="flex gap-1 overflow-x-auto px-3 py-3 lg:flex-col lg:overflow-y-auto lg:overflow-x-visible no-scrollbar">
          {links.map(({ href, label, icon: Icon }) => {
            const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex shrink-0 items-center gap-3 border px-3 py-2.5 text-[12px] transition-colors lg:shrink ${
                  active
                    ? "border-accent/40 bg-accent/[0.06] text-ink"
                    : "border-transparent text-muted"
                }`}
              >
                <Icon size={14} aria-hidden className={active ? "text-accent" : ""} />
                {label}
                {href === "/admin/messages" && unread > 0 ? (
                  <span className="ml-auto bg-accent px-1.5 py-0.5 font-mono text-[9px] text-black">
                    {unread}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-line px-3 py-4">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2 text-[12px] text-muted"
          target="_blank"
        >
          <ExternalLink size={14} aria-hidden />
          View site
        </Link>
        <p className="mt-2 truncate px-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[#5f5f5f]">
          {email}
        </p>
        <form action={logoutAction}>
          <button
            type="submit"
            className="mt-2 flex w-full items-center gap-3 px-3 py-2 text-left text-[12px] text-muted"
          >
            <LogOut size={14} aria-hidden />
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
