import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { AdjacentRoutes } from "@/components/inner/AdjacentRoutes";
import { PageBanner } from "@/components/inner/PageBanner";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact information and location details for the ${SITE_CONFIG.department}, ${SITE_CONFIG.college}, ${SITE_CONFIG.location}.`,
};

const contactCards = [
  {
    code: "DIR-01",
    label: "Campus Address",
    value: SITE_CONFIG.contactPlaceholders.address,
    note: `${SITE_CONFIG.college}, ${SITE_CONFIG.location}`,
    icon: MapPin,
  },
  {
    code: "DIR-02",
    label: "Official Email",
    value: SITE_CONFIG.contactPlaceholders.email,
    note: "No unofficial email addresses listed.",
    icon: Mail,
  },
  {
    code: "DIR-03",
    label: "Telephone",
    value: SITE_CONFIG.contactPlaceholders.phone,
    note: "Verified department contact line pending.",
    icon: Phone,
  },
  {
    code: "DIR-04",
    label: "Office Hours",
    value: SITE_CONFIG.contactPlaceholders.officeHours,
    note: "Verified working days and timings pending.",
    icon: Clock,
  },
];

export default function ContactPage() {
  return (
    <div className="flex flex-1 flex-col">
      <PageBanner
        route="/contact"
        eyebrow="ENQUIRIES & LOCATION"
        heading="Contact"
        headingAccent="Information"
        summary="Official correspondence details, campus location plate, and enquiry guidance — clearly marked until verified institutional details are provided."
        anchors={[
          { label: "01 / Contact Directory", href: "#details" },
          { label: "02 / Campus Location", href: "#location" },
          { label: "03 / Enquiries", href: "#enquiries" },
        ]}
      />

      {/* 01. Contact Directory Cards */}
      <section
        id="details"
        className="ds-surface-paper border-b border-[var(--color-border-subtle)] py-[var(--space-section-md)]"
      >
        <div className="ds-container">
          <SectionHeading
            index="01"
            eyebrow="OFFICIAL CHANNELS"
            title="Department"
            titleAccent="Details"
            description="Every contact field remains explicitly marked as a placeholder until officially confirmed."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.code} delay={idx * 0.06}>
                  <article className="ds-hover-lift ds-corner-ticks ds-corner-ticks-dark flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--surface-pure)] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="ds-type-label text-[var(--cyan-700)]">
                          {item.code}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-accent)] bg-[var(--electric-100)] text-[var(--electric-700)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-semibold text-[var(--ink-950)]">
                        {item.label}
                      </h3>
                      <p className="mt-2 text-[var(--text-body-sm)] font-medium text-[var(--ink-800)]">
                        {item.value}
                      </p>
                    </div>
                    <p className="mt-6 border-t border-[var(--color-border-subtle)] pt-3 text-[var(--text-caption)] text-[var(--ink-500)]">
                      {item.note}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02. Campus Location Map Placeholder + 03. Enquiries */}
      <section
        id="location"
        className="ds-surface-mist ds-bg-grid-light py-[var(--space-section-md)]"
      >
        <div className="ds-container">
          <div className="ds-editorial-grid items-stretch gap-y-8">
            {/* Map / Location Plate */}
            <Reveal className="col-span-12 lg:col-span-7">
              <div className="ds-surface-dark ds-bg-dots-dark ds-corner-ticks flex h-full min-h-[22rem] flex-col justify-between rounded-[var(--radius-md)] border border-[rgba(148,184,255,0.24)] p-7 md:p-10">
                <div className="flex items-center justify-between gap-3">
                  <span className="ds-type-label text-[var(--cyan-300)]">
                    CAMPUS LOCATION &mdash; MAP PLACEHOLDER
                  </span>
                  <MapPin
                    className="h-5 w-5 text-[var(--cyan-400)]"
                    aria-hidden="true"
                  />
                </div>

                <div className="my-10 flex flex-col items-center justify-center rounded-[var(--radius-sm)] border border-dashed border-[rgba(34,211,238,0.34)] bg-[rgba(3,7,18,0.68)] px-6 py-12 text-center">
                  <p className="ds-type-label text-[var(--ink-dark-primary)]">
                    Official Map Embed Pending
                  </p>
                  <p className="mt-2 max-w-[26rem] text-[var(--text-body-sm)] text-[var(--ink-dark-muted)]">
                    Reserved for the verified map pin and campus directions for{" "}
                    {SITE_CONFIG.college}, {SITE_CONFIG.location}.
                  </p>
                </div>

                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--electric-300)]">
                  Verified street address &amp; coordinates pending confirmation
                </p>
              </div>
            </Reveal>

            {/* Enquiry Guidance Notice (no fake submission backend) */}
            <Reveal
              className="col-span-12 lg:col-span-5"
              delay={0.08}
            >
              <div
                id="enquiries"
                className="flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--surface-pure)] p-7 md:p-9"
              >
                <div>
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-accent)] bg-[var(--electric-100)] text-[var(--electric-700)]">
                    <MessageSquare className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="ds-type-label text-[var(--electric-700)]">
                    ENQUIRY GUIDANCE
                  </span>
                  <h2 className="mt-3 font-display text-[length:var(--text-h2)] font-semibold leading-[var(--leading-tight)] text-[var(--ink-950)]">
                    Enquiry Form — Pending Setup
                  </h2>
                  <p className="mt-4 text-[var(--text-body-sm)] leading-[var(--leading-body)] text-[var(--ink-700)]">
                    An interactive enquiry form is intentionally deferred until
                    official recipient email addresses and mail-handling
                    requirements are approved. No messages are collected or
                    transmitted here yet.
                  </p>
                </div>

                <div className="mt-8 rounded-[var(--radius-sm)] border border-dashed border-[var(--surface-slate)] bg-[var(--surface-porcelain)] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--cyan-700)]">
                    Future Integration Ready
                  </p>
                  <p className="mt-1 text-[var(--text-caption)] text-[var(--ink-500)]">
                    Accessible form fields (Name, Email, Subject, Message) and
                    validation can be wired once delivery endpoints are confirmed.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <AdjacentRoutes route="/contact" />
    </div>
  );
}
