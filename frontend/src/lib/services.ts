import { Headset, Workflow, Globe, Monitor, CalendarDays, Users, type LucideIcon } from "lucide-react";

export type Service = {
  slug: string;
  navLabel: string;
  title: string;
  tagline: string;
  heroImage: string;
  heading: string;
  intro: string;
  support: string[];
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    slug: "customer-experience",
    navLabel: "Customer Experience",
    title: "Customer Experience & Contact Centre",
    tagline: "Every conversation is an opportunity to build trust. Make yours count.",
    heroImage: "/customer-experience.jpg.jpg",
    heading: "A consistent, human customer experience that builds lasting loyalty.",
    intro: "Create meaningful connections at every touchpoint with dedicated teams who understand your customers and represent your brand with care.",
    support: [
      "Inbound and outbound contact centre support",
      "Email, live chat and social media customer care",
      "Customer retention and relationship management",
      "Order management and customer enquiries",
    ],
    icon: Headset,
  },
  {
    slug: "business-process-outsourcing",
    navLabel: "BPO Services",
    title: "Business Process Outsourcing",
    tagline: "Simplify your operations. Give your business room to grow.",
    heroImage: "/business-process-outsourcing.jpg.jpg",
    heading: "More operational flexibility, clearer processes and time to focus on growth.",
    intro: "Keep your focus on your core business while our teams manage the operational processes that keep it moving. We design support around your workflows, not the other way around.",
    support: [
      "Back-office administration and data processing",
      "Document management and record maintenance",
      "Order processing and operational coordination",
      "Reporting and quality assurance support",
    ],
    icon: Workflow,
  },
  {
    slug: "multilingual-support",
    navLabel: "Multilingual Support",
    title: "Multilingual Customer Support",
    tagline: "Speak your customers’ language. Connect beyond borders.",
    heroImage: "/multilingual-support.jpg.jpg",
    heading: "A more accessible customer experience across the markets you serve.",
    intro: "Bring your brand closer to international customers with language-matched support. Language availability and coverage are agreed during discovery, so your solution meets real customer needs.",
    support: [
      "Language-matched customer support teams",
      "Localised email and chat communications",
      "Culturally aware customer interactions",
      "Agreed language coverage and quality review",
    ],
    icon: Globe,
  },
  {
    slug: "technical-support",
    navLabel: "Technical Support",
    title: "Technical Support & Helpdesk",
    tagline: "Practical answers. Faster resolutions. Happier customers.",
    heroImage: "/technical-support.jpg.jpg",
    heading: "Organised technical assistance that keeps users informed and your specialists focused.",
    intro: "Give your users a dependable first point of contact. Our helpdesk teams follow your knowledge base and escalation procedures to help resolve everyday technical issues.",
    support: [
      "First-line product and application assistance",
      "Helpdesk ticket triage and management",
      "Troubleshooting using approved procedures",
      "Escalation and resolution follow-up",
    ],
    icon: Monitor,
  },
  {
    slug: "virtual-assistant",
    navLabel: "Virtual Assistant Services",
    title: "Virtual Assistant Services",
    tagline: "The right support behind your next big move.",
    heroImage: "/virtual-assistant.jpg.jpg",
    heading: "A more organised working day and dependable support that fits your business.",
    intro: "Delegate the everyday details with confidence. Dedicated remote support helps business owners and teams stay organised and spend more time on the work that matters most.",
    support: [
      "Calendar, email and meeting coordination",
      "Research, data entry and document preparation",
      "Customer follow-up and CRM administration",
      "Day-to-day administrative support",
    ],
    icon: CalendarDays,
  },
  {
    slug: "recruitment",
    navLabel: "Recruitment Solutions",
    title: "Recruitment & Workforce Solutions",
    tagline: "Exceptional people. A stronger future for your business.",
    heroImage: "/recruitment.jpg.jpg",
    // No screenshot was shared for this page, so replace this text with your own.
    heading: "The right people, found and prepared for the way you work.",
    intro: "Build a team that fits your culture and your goals. We source, screen and prepare candidates around the roles you need to fill.",
    support: [
      "Talent sourcing and candidate screening",
      "Shortlisting and interview coordination",
      "Onboarding and training support",
      "Workforce planning and team growth",
    ],
    icon: Users,
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);