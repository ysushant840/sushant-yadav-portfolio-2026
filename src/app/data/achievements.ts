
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
    | "Media"
    | "Training"
    | "Internship";
  result: string;
  year: string;
  organizer: string;
  description: string;
  proofStatus: "Documented" | "Certificate Pending" | "Details to Verify";
  featured: boolean;
  proofFiles?: string[];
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
    proofStatus: "Documented",
    featured: true,
    proofFiles: ["national showcase winner.jpeg"],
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
    proofStatus: "Documented",
    featured: true,
    proofFiles: ["manak Inspired award (1).pdf"],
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
    proofFiles: ["india international science festivals.jpeg"],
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
    id: "ncsc-participation",
    title: "National Children's Science Congress",
    category: "Participation",
    result: "Participant (2019) · Guide Teacher (2023) · Invited Judge (2026)",
    year: "2019–2026",
    organizer: "National Children's Science Congress",
    description: "A continuing journey with the National Children's Science Congress: recognized as State Child Scientist through participation in the 27th State Level NCSC in 2019, acknowledged as Guide Teacher at the 31st State Level NCSC in 2023, and invited to serve as a Judge for the District-Level Project Presentation Competition at the 32nd NCSC in 2026.",
    proofStatus: "Documented",
    featured: true,
    proofFiles: ["/images/ncsc/ncsc-participation-certificates.pdf", "/images/ncsc/ncsc-judge-2026.jpeg"],
  },

  {
    id: "ieee-chairperson",
    title: "IEEE Student Branch Chairperson",
    category: "Leadership",
    result: "Student Branch Chairperson",
    year: "2025–2026",
    organizer: "IEEE BBDNIIT Student Branch",
    description:
  "Appointed IEEE Student Branch Chairperson in 2025 and continuing in the role. Led student engagement and coordinated the branch team.",
    proofStatus: "Documented",
    featured: true,
    proofFiles: ["ieee voluntar.pdf"],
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
    proofStatus: "Documented",
    featured: true,
    proofFiles: ["gdgc core team.jpeg", "gdgc core team 1.jpeg"],
  },


  {
    id: "rajya-puraskar",
    title: "Rajya Puraskar — Bharat Scouts & Guides",
    category: "Award",
    result: "Rajya Puraskar Award",
    year: "2018",
    organizer: "Bharat Scouts & Guides, Uttar Pradesh",
    description: "State-level recognition documented by the original award certificate.",
    proofStatus: "Documented",
    featured: true,
    proofFiles: ["Governor Awarded 2.jpg.jpeg"],
  },
  {
    id: "cmet-disaster-training",
    title: "Skill-Based Training for Effective Response to Disaster",
    category: "Training",
    result: "Completed 3-Day Training",
    year: "2020",
    organizer: "Centre for Maritime Education and Training (CMET), Lucknow",
    description: "Three-day disaster response training. Certificate identifies the participant as a Rover of Bharat Scouts & Guides, Uttar Pradesh.",
    proofStatus: "Documented",
    featured: false,
    proofFiles: ["Cmet.jpg.jpeg"],
  },
  {
    id: "kalam-pragati-internship",
    title: "Kalam Pragati MakeX Internship",
    category: "Internship",
    result: "Rapid Prototyping & Design Thinking",
    year: "2025",
    organizer: "Kalam Pragati",
    description: "Internship certificate for training in rapid prototyping and design thinking.",
    proofStatus: "Documented",
    featured: false,
    proofFiles: ["intership.jpeg"],
  },
  {
    id: "indian-defspace-symposium-2026",
    title: "4th Indian DefSpace Symposium",
    category: "Participation",
    result: "Attendee",
    year: "2026",
    organizer: "Indian Space Association (ISpA), with DRDO",
    description: "Participation at Manekshaw Centre, New Delhi, on 23–24 April 2026.",
    proofStatus: "Documented",
    featured: false,
    proofFiles: ["G45_IDS2026_attendee_certificate (1) (1).pdf"],
  },
  {
    id: "icact-2026-presentation",
    title: "ICACT 2026 — Research Paper Presentation",
    category: "Research",
    result: "Paper Presentation",
    year: "2026",
    organizer: "ICACT 2026",
    description: "Certificate documenting presentation participation for the research paper.",
    proofStatus: "Documented",
    featured: false,
    proofFiles: ["ICACT-758635 (1).pdf"],
  },


  {
    id: "college-fest-winners",
    title: "College Fest Competition Winners",
    category: "Competition",
    result: "Multiple 1st Position Wins — UTKARSH 2025 & 2026",
    year: "2025–2026",
    organizer: "UTKARSH College Fest",
    description: "Recognised for first-place performances across multiple competitions at UTKARSH. Explore the winners and supporting certificates by year.",
    proofStatus: "Documented",
    featured: true,
    proofFiles: ["utkrash think thank 2025.jpg.jpeg"],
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
