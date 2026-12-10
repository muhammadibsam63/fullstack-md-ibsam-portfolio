import type { Metadata } from "next";
// Font Awesome icons are loaded globally; channel icons are referenced by FA class names below.
import Portrait from "@/components/site/Portrait";
import ContactForm from "@/components/site/ContactForm";
import { getProfile, portraitFor, whatsappUrl } from "@/lib/profile";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Muhammad Ibsam — full-stack web developer in Karachi. Email, WhatsApp, GitHub, Instagram and LinkedIn, plus a direct message form.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const profile = await getProfile();

  const channels = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: "fa-solid fa-envelope" },
    { label: "Phone", value: profile.phone, href: `tel:${profile.phone}`, icon: "fa-solid fa-phone" },
    { label: "WhatsApp", value: "Message on WhatsApp", href: whatsappUrl(profile), icon: "fa-brands fa-whatsapp" },
    { label: "GitHub", value: profile.github.replace(/^https?:\/\//, ""), href: profile.github, icon: "fa-brands fa-github" },
    { label: "Instagram", value: "Instagram profile", href: profile.instagram, icon: "fa-brands fa-instagram" },
    { label: "LinkedIn", value: "LinkedIn network", href: profile.linkedin, icon: "fa-brands fa-linkedin-in" },
  ].filter((channel) => channel.href);

  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-[100px] md:pt-[120px]">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
        <div className="pointer-events-none absolute right-0 top-10 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,214,0,0.09),transparent_65%)]" />
        <div className="shell relative">
          <p className="eyebrow">Contact / 06</p>
          <h1 className="display mt-7 text-[clamp(2.2rem,9vw,4rem)] max-w-[14ch] md:text-[clamp(2.4rem,6vw,5rem)]">
            LET&apos;S
            <br />
            <span className="text-accent">TALK.</span>
          </h1>
          <p className="mt-8 max-w-[52ch] text-[15px] leading-relaxed text-muted">
            For internships, junior roles, collaborations or a project question — send a
            message and I will respond with something useful.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="shell grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <Portrait
              variant="contact"
              className="max-w-[360px] rounded-sm"
              src={portraitFor(profile)}
              focus={profile.portraitFocus}
            />
            {profile.availability ? (
              <div className="mt-8 flex items-center gap-3 border border-accent/30 bg-accent/[0.04] px-4 py-3">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  {profile.availabilityText}
                </p>
              </div>
            ) : null}
            <div className="mt-8 flex items-start gap-3 border-t border-line pt-6">
              <i className="fa-solid fa-location-dot mt-0.5 text-accent" aria-hidden />
              <div>
                <p className="text-[15px] text-ink">{profile.fullName}</p>
                <p className="mt-1 text-sm text-muted">{profile.location}</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-[clamp(1.5rem,2.6vw,2rem)] text-ink">
              Send a direct message
            </h2>
            <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted">
              This form writes to the private admin inbox. You will see a confirmation only
              after it is genuinely stored.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>

            <div className="mt-14 border-t border-line pt-8">
              <p className="eyebrow">Direct channels</p>
              <ul className="mt-6 grid gap-0 sm:grid-cols-2">
                {channels.map(({ label, value, href, icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
                      className="flex items-start gap-3 border-b border-line py-4"
                    >
                      <i className={`${icon} mt-0.5 shrink-0 text-accent`} aria-hidden />
                      <span>
                        <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                          {label}
                        </span>
                        <span className="mt-1 flex items-center gap-1.5 break-all text-[13px] text-ink">
                          {value}
                          {href.startsWith("http") ? <i className="fa-solid fa-arrow-up-right text-[10px]" aria-hidden /> : null}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
