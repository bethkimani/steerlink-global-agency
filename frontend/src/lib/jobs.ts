export type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
};

export const departments = [
  "Customer Experience",
  "Business Process Outsourcing",
  "Multilingual Support",
  "Technical Support",
  "Virtual Assistant Services",
  "Recruitment",
];

export const locations = ["Nairobi", "Remote", "Hybrid"];

// Only add confirmed openings here.
export const jobs: Job[] = [
  // {
  //   id: "cx-agent-1",
  //   title: "Customer Support Agent",
  //   department: "Customer Experience",
  //   location: "Nairobi",
  //   type: "Full-time",
  //   summary: "Support customers across voice, email and chat.",
  // },
];