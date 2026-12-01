
export type Achievement = {
  id: string;
  title: string;
  category:
    | "Competition"
    | "Award"
    | "Participation"
    | "Judging"
    | "Leadership"
    | "Research"
    | "Media";
  result: string;
  year: string;
  organizer: string;
  description: string;
  proofStatus: "Documented" | "Certificate Pending" | "Details to Verify";
  featured: boolean;
};

export const achievements: Achievement[] = [
  {
    id: "make-tomorrow-2018",
    title: "Make Tomorrow: Innovation for Generations",
    category: "Competition",
    result: "National Showcase Winner",
    year: "2018",
    organizer: "NITI Aayog, Intel and Atal Innovation Mission",
    description:
      "Recognised as a National Showcase Winner for an innovation project.",
    proofStatus: "Details to Verify",
    featured: true,
  },
  {
    id: "inspire-manak",
    title: "INSPIRE Award-MANAK",
    category: "Award",
    result: "Awardee — ₹10,000 Grant Mentioned",
    year: "To verify",
    organizer: "Department of Science and Technology, Government of India",
    description:
      "Recognition for an innovation idea, as described in Sapnon Se Shikhar Tak.",
    proofStatus: "Details to Verify",
    featured: true,
  },
  {
    id: "iisf-2024",
    title: "India International Science Festival",
    category: "Award",
    result: "Best Poster Presentation Award",
    year: "2024",
    organizer: "India International Science Festival",
    description:
      "Recognition for the Smart Stretcher innovation project.",
    proofStatus: "Documented",
    featured: true,
  },
  {
    id: "ncsc-judge-2026",
    title: "32nd National Children's Science Congress",
    category: "Judging",
    result: "Invited & Served as Judge — District-Level Project Presentation Competition",
    year: "2026",
    organizer: "National Children's Science Congress, Sant Kabir Nagar, Uttar Pradesh",
    description:
      "Invited to serve as a judge for the District-Level Project Presentation Competition held on 4 November 2026 at Hiralal Ramniwas Inter College, Khalilabad, Sant Kabir Nagar, Uttar Pradesh. Supported by the official invitation letter and Certificate of Appreciation.",
    proofStatus: "Documented",
    featured: true,
  },
  {
    id: "iisf-2025",
    title: "India International Science Festival",
    category: "Participation",
    result: "Young Scientist Forum / Conclave",
    year: "2025",
    organizer: "India International Science Festival",
    description:
      "Participation mentioned in the book Sapnon Se Shikhar Tak.",
    proofStatus: "Details to Verify",
    featured: false,
  },
  {
    id: "nscs",
    title: "National Children’s Science Congress",
    category: "Participation",
    result: "Participation",
    year: "To verify",
    organizer: "National Children's Science Congress",
    description:
      "Participation mentioned in the book Sapnon Se Shikhar Tak.",
    proofStatus: "Details to Verify",
    featured: false,
  },
  {
    id: "state-exhibition",
    title: "State-Level Exhibition",
    category: "Participation",
    result: "Participation",
    year: "To verify",
    organizer: "State-Level Exhibition",
    description:
      "Participation mentioned in the book Sapnon Se Shikhar Tak. Exact event details are pending.",
    proofStatus: "Details to Verify",
    featured: false,
  },
  {
    id: "ieee-chairperson",
    title: "IEEE Student Branch Chairperson",
    category: "Leadership",
    result: "Student Branch Chairperson",
    year: "2025–2026",
    organizer: "IEEE BBDNIIT Student Branch",
    description:
  "Appointed IEEE Student Branch Chairperson in 2025 and continuing in the role. Led student engagement, coordinated the branch team, and hosted and organized multiple college-level technical and innovation events.",
    proofStatus: "Details to Verify",
    featured: true,
  },

  {
    id: "ieee-events-hosted",
    title: "Technical Events Hosted & Organized",
    category: "Leadership",
    result: "Multiple College-Level Events Hosted and Organized",
    year: "2025–2026",
    organizer: "IEEE BBDNIIT Student Branch",
    description:
      "Hosted and organized multiple college-level technical and innovation events as IEEE Student Branch Chairperson, contributing to event planning, team coordination and student engagement.",
    proofStatus: "Details to Verify",
    featured: true,
  },
  {
    id: "gdg-campus-core-team",
    title: "Google Developer Groups on Campus",
    category: "Leadership",
    result: "Core Team Member (Joined in 2025)",
    year: "2025",
    organizer: "Google Developer Groups on Campus",
    description:
      "Contributing as a core team member to the campus developer community and its technical activities.",
    proofStatus: "Details to Verify",
    featured: true,
  },

];

export const mediaHighlights = {
  majorNewspaperFeatures: "27+",
  totalNewspaperAppearances: "50+",
  knownPublications: [
    "Amar Ujala",
    "Dainik Jagran",
    "Dainik Bhaskar",
  ],
};

export const bookFeature = {
  title: "Sapnon Se Shikhar Tak",
  chapter: "छोटे शहर से नवाचार की उड़ान",
  dedicatedPages: 6,
  publisher: "Aakar Prakashan",
  isbn: "978-81-686659-0-3",
};
