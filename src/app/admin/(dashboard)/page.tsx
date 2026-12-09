import Link from "next/link";
import {
  ArrowUpRight, FolderKanban, Inbox, Image as ImageIcon, Wrench,
  Plus, FileText, Circle, Check, FlaskConical,
} from "lucide-react";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { getActiveCv, getProfile, portraitFor } from "@/lib/profile";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const session = await getSession();

  const [
    projects, published, featured, skills, experiences, messages, unread,
    archived, media, lab, labPublished, notifications,
  ] = await Promise.all([
    db.project.count().catch(() => 0),
    db.project.count({ where: { published: true } }).catch(() => 0),
    db.project.count({ where: { featured: true } }).catch(() => 0),
    db.skill.count().catch(() => 0),
    db.experience.count().catch(() => 0),
    db.message.count().catch(() => 0),
    db.message.count({ where: { read: false, archived: false } }).catch(() => 0),
    db.message.count({ where: { archived: true } }).catch(() => 0),
    db.mediaAsset.count().catch(() => 0),
    db.labExperiment.count().catch(() => 0),
    db.labExperiment.count({ where: { published: true, enabled: true } }).catch(() => 0),
    db.notification
      .findMany({ orderBy: { createdAt: "desc" }, take: 5 })
      .catch(() => []),
  ]);

  const recentMessages = await db.message
    .findMany({ orderBy: { createdAt: "desc" }, take: 4 })
    .catch(() => []);

  const recentProjects = await db.project
    .findMany({ orderBy: { updatedAt: "desc" }, take: 5 })
    .catch(() => []);

  const [profile, activeCv, lastVersion, lastActivity] = await Promise.all([
    getProfile(),
    getActiveCv(),
    db.contentVersion.findFirst({ orderBy: { createdAt: "desc" } }).catch(() => null),
    db.activityLog.findFirst({ orderBy: { createdAt: "desc" } }).catch(() => null),
  ]);

  const publishing = [
    {
      label: "Profile",
      value: portraitFor(profile) ? "Photograph live" : "No portrait",
      note: profile.updatedAt
        ? `Updated ${profile.updatedAt.toISOString().slice(0, 16).replace("T", " ")}`
        : "Using bundled defaults",
      href: "/admin/profile",
    },
    {
      label: "Internship status",
      value: profile.availability ? "Open" : "Closed",
      note: profile.availabilityText,
      href: "/admin/profile",
    },
    {
      label: "Active CV",
      value: activeCv ? "Uploaded PDF" : "Bundled PDF",
      note: activeCv ? activeCv.filename : "Served from /cv/download",
      href: "/admin/cv",
    },
    {
      label: "Last content update",
      value: lastVersion
        ? lastVersion.createdAt.toISOString().slice(0, 10)
        : lastActivity
          ? lastActivity.createdAt.toISOString().slice(0, 10)
          : "Never",
      note: lastActivity ? lastActivity.action : "No writes recorded yet",
      href: "/admin/activity",
    },
  ];

  const stats = [
    { label: "Projects", value: projects, note: `${published} published · ${projects - published} drafts`, href: "/admin/projects", icon: FolderKanban },
    { label: "Unread messages", value: unread, note: `${messages} total · ${archived} archived`, href: "/admin/messages", icon: Inbox },
    { label: "Skills tracked", value: skills, note: `${experiences} journey entries`, href: "/admin/skills", icon: Wrench },
    { label: "Lab experiments", value: lab, note: `${labPublished} live · ${lab - labPublished} hidden`, href: "/admin/lab", icon: FlaskConical },
    {
      label: "Media assets",
      value: media,
      note: process.env.BLOB_READ_WRITE_TOKEN ? "Vercel Blob storage" : "Public /uploads folder",
      href: "/admin/media",
      icon: ImageIcon,
    },
  ];

  return (
    <div className="mx-auto max-w-[1180px]">
      <header className="flex flex-col gap-4 border-b border-line pb-7 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Command center</p>
          <h1 className="display mt-4 text-[clamp(1.9rem,4vw,3rem)]">
            WELCOME BACK{session ? `, ${session.name.split(" ")[0].toUpperCase()}` : ""}.
          </h1>
          <p className="mt-3 text-sm text-muted">
            Everything published here appears on the public site immediately.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/projects/new" className="btn btn-accent h-[42px] px-4 text-[12px]">
            <Plus size={14} aria-hidden />
            New project
          </Link>
          <Link href="/admin/content" className="btn btn-ghost h-[42px] px-4 text-[12px]">
            <FileText size={14} aria-hidden />
            Edit content
          </Link>
          <Link href="/admin/profile" className="btn btn-ghost h-[42px] px-4 text-[12px]">
            <Plus size={14} aria-hidden />
            Profile
          </Link>
        </div>
      </header>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map(({ label, value, note, href, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="group border border-line bg-[#080808] p-5 transition-colors focus-visible:border-accent"
          >
            <div className="flex items-start justify-between">
              <Icon size={16} className="text-accent" aria-hidden />
              <ArrowUpRight size={14} className="text-[#3d3d3d]" aria-hidden />
            </div>
            <p className="mt-6 font-display text-[2.4rem] leading-none text-ink">{value}</p>
            <p className="mt-3 text-[13px] text-ink">{label}</p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">{note}</p>
          </Link>
        ))}
      </section>

      <section className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {publishing.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="border border-line bg-[#0b0b0b] px-4 py-3.5"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">{item.label}</p>
            <p className="mt-2 text-[13px] text-ink">{item.value}</p>
            <p className="mt-1 truncate font-mono text-[8px] uppercase tracking-[0.12em] text-[#5f5f5f]">
              {item.note}
            </p>
          </Link>
        ))}
      </section>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <section className="border border-line bg-[#080808]">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <div>
              <p className="font-display text-[15px] text-ink">Recent messages</p>
              <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                Contact inbox
              </p>
            </div>
            <Link
              href="/admin/messages"
              className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent"
            >
              Open inbox
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <p className="px-5 py-10 text-sm text-muted">
              No messages yet. The contact form on the public site writes here.
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {recentMessages.map((message) => (
                <li key={message.id}>
                  <Link
                    href={`/admin/messages/${message.id}`}
                    className="flex items-start gap-3 px-5 py-4"
                  >
                    <Circle
                      size={7}
                      aria-hidden
                      className={`mt-1.5 shrink-0 ${
                        message.read ? "text-[#333]" : "fill-accent text-accent"
                      }`}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-[13px] text-ink">{message.subject}</span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                          {message.createdAt.toISOString().slice(0, 10)}
                        </span>
                      </span>
                      <span className="mt-1 block truncate text-[12px] text-muted">
                        {message.name} · {message.email}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="border border-line bg-[#080808]">
          <div className="border-b border-line px-5 py-4">
            <p className="font-display text-[15px] text-ink">Activity</p>
            <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              Notifications
            </p>
          </div>
          {notifications.length === 0 ? (
            <p className="px-5 py-10 text-sm text-muted">Nothing new right now.</p>
          ) : (
            <ul className="divide-y divide-line">
              {notifications.map((item) => (
                <li key={item.id} className="flex items-start gap-3 px-5 py-4">
                  <Check size={13} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                  <div>
                    <p className="text-[13px] text-ink">{item.title}</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-muted">{item.body}</p>
                    <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#5f5f5f]">
                      {item.createdAt.toISOString().slice(0, 16).replace("T", " ")}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="mt-6 border border-line bg-[#080808]">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <p className="font-display text-[15px] text-ink">Recently updated projects</p>
            <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              Content studio
            </p>
          </div>
          <Link
            href="/admin/projects"
            className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent"
          >
            Manage all
          </Link>
        </div>
        {recentProjects.length === 0 ? (
          <p className="px-5 py-10 text-sm text-muted">
            No projects in the database yet. Run the seed script or create one.
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {recentProjects.map((project) => (
              <li key={project.id}>
                <Link
                  href={`/admin/projects/${project.id}`}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                      {String(project.order).padStart(2, "0")}
                    </span>
                    <span className="text-[13px] text-ink">{project.title}</span>
                    {project.featured ? (
                      <span className="border border-accent/40 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-accent">
                        Featured
                      </span>
                    ) : null}
                  </span>
                  <span className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                    {project.published ? "Published" : "Draft"}
                    <span className="text-[#3d3d3d]">/</span>
                    {project.category}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
