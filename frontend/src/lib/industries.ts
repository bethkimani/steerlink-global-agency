import {
  Landmark,
  ShieldCheck,
  ShoppingBag,
  HeartPulse,
  Wifi,
  Plane,
  Truck,
  Monitor,
  GraduationCap,
  Home,
  type LucideIcon,
} from "lucide-react";

export type Industry = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const industries: Industry[] = [
  {
    title: "Financial Services",
    description: "Customer enquiries, account administration and operational support.",
    icon: Landmark,
  },
  {
    title: "Insurance",
    description: "Policy enquiries, claims administration and customer communication.",
    icon: ShieldCheck,
  },
  {
    title: "E-commerce & Retail",
    description: "Order support, returns coordination and customer retention.",
    icon: ShoppingBag,
  },
  {
    title: "Healthcare Administration",
    description: "Appointment coordination and non-clinical administrative support.",
    icon: HeartPulse,
  },
  {
    title: "Telecommunications",
    description: "Subscriber care, billing enquiries and first-line assistance.",
    icon: Wifi,
  },
  {
    title: "Hospitality & Travel",
    description: "Reservations, guest communication and booking administration.",
    icon: Plane,
  },
  {
    title: "Logistics & Transport",
    description: "Shipment enquiries, delivery coordination and customer updates.",
    icon: Truck,
  },
  {
    title: "Technology",
    description: "Product support, helpdesk assistance and operational workflows.",
    icon: Monitor,
  },
  {
    title: "Education",
    description: "Admissions enquiries, student communication and administration.",
    icon: GraduationCap,
  },
  {
    title: "Real Estate",
    description: "Lead coordination, viewing appointments and property administration.",
    icon: Home,
  },
];