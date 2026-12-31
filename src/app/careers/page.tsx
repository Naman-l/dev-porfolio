import type { Metadata } from "next";
import CareersView from "@/components/careers/CareersView";
import { site } from "@/content/site";

const description =
  "Career journey of Naman Sharma — Technical Lead at Joveo building Tandem 0→1 (promoted from Software Engineer to Senior Software Engineer to Technical Lead), previously Software Engineer at OfBusiness and Intern at Zostel.";

export const metadata: Metadata = {
  title: "Careers",
  description,
  alternates: { canonical: "/careers" },
  openGraph: {
    title: `Careers | ${site.fullName}`,
    description,
    url: "/careers",
    siteName: site.fullName,
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: `Careers | ${site.fullName}`,
    description,
    site: "@the_growing_up",
    creator: "@the_growing_up",
  },
};

export default function CareersPage() {
  return <CareersView />;
}
