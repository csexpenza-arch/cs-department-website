import type { Metadata } from "next";
import { RouteFrame } from "@/components/layout/RouteFrame";

export const metadata: Metadata = {
  title: "Activities",
  description:
    "Departmental activities, seminars, and student initiatives at the Department of Computer Science, St. John's College, Palayamkottai.",
};

export default function ActivitiesPage() {
  return (
    <RouteFrame
      route="/activities"
      heading="Events &"
      headingAccent="Activities"
      summary="Route reserved for verified seminars, workshops, symposia, and student association initiatives."
      slots={[
        {
          label: "Slot 01 / Upcoming Events",
          note: "Reserved for verified departmental schedules and event announcements.",
          span: "wide",
        },
        {
          label: "Slot 02 / Student Association",
          note: "Reserved for official association details and activities.",
          span: "narrow",
        },
        {
          label: "Slot 03 / Workshops & Seminars",
          note: "Reserved for documented guest lectures and technical sessions.",
          span: "half",
        },
        {
          label: "Slot 04 / Outreach & Archive",
          note: "Reserved for verified past activities and community programmes.",
          span: "half",
        },
      ]}
    />
  );
}
