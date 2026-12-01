
export type PortfolioEvent = {
  id: string;
  title: string;
  date: string;
  category: "Leadership" | "Technical" | "Innovation" | "Social" | "Administrative";
  role: string;
  organization: string;
  description: string;
  scale?: string;
  proofStatus: "Documented" | "Details to Verify";
  featured: boolean;
};

export const events: PortfolioEvent[] = [
  {
    id: "ieee-chapter-launch-2025",
    title: "IEEE Student Chapter Launch Conference",
    date: "04 November 2025",
    category: "Leadership",
    role: "Chairperson; led chapter launch planning",
    organization: "IEEE Student Branch, BBDNIIT",
    description:
      "A strategic conference focused on establishing the IEEE Student Chapter, committee formation, membership roadmap and student engagement.",
    scale: "22 IEEE members",
    proofStatus: "Documented",
    featured: true,
  },
  {
    id: "ieee-awareness-2025",
    title: "IEEE Awareness Program 2025",
    date: "06–07 November 2025",
    category: "Leadership",
    role: "Branch Chair and Event Lead",
    organization: "IEEE Student Branch, BBDNIIT",
    description:
      "A two-day awareness initiative introducing first-year students to IEEE, its global network, membership benefits and professional development opportunities.",
    scale: "750+ students",
    proofStatus: "Documented",
    featured: true,
  },
  {
    id: "iks-ai-convergence-2026",
    title: "IKS – AI Convergence",
    date: "20 February 2026",
    category: "Innovation",
    role: "IEEE Chairperson; event leadership",
    organization: "IEEE Student Branch, BBDNIIT",
    description:
      "An idea-based academic challenge exploring the intersection of Indian Knowledge Systems and Artificial Intelligence through an internal evaluation round.",
    scale: "60 IEEE members and 6 guests",
    proofStatus: "Documented",
    featured: true,
  },
  {
    id: "innvedx-planning-2026",
    title: "InnVedX Code Hackathon – Planning Meeting",
    date: "23 February 2026",
    category: "Technical",
    role: "Planning and coordination",
    organization: "IEEE Student Branch, BBDNIIT",
    description:
      "A preparatory meeting to finalize the hackathon structure, theme, evaluation criteria, task allocation, logistics and execution roadmap.",
    scale: "18 IEEE members",
    proofStatus: "Documented",
    featured: false,
  },
  {
    id: "innvedx-internal-round-2026",
    title: "InnVedX Code Hackathon – Internal Presentation Round",
    date: "25 February 2026",
    category: "Technical",
    role: "Event Coordinator",
    organization: "IEEE Student Branch, BBDNIIT",
    description:
      "An internal evaluation round where student teams presented ideas aligned with Build for Bharat – Open Innovation & Vedic-Inspired Computing.",
    scale: "70+ students and 4 faculty evaluators",
    proofStatus: "Documented",
    featured: true,
  },
  {
    id: "utkarsh-review-2026",
    title: "UTKARSH 2026 Technical Achievements Review",
    date: "03 March 2026",
    category: "Leadership",
    role: "IEEE Branch Chair; team leadership",
    organization: "IEEE Student Branch, BBDNIIT",
    description:
      "An online review and celebration of the IEEE team's technical competition results and contribution to the institute's Overall Technical Trophy.",
    scale: "Six trophies reported by the IEEE team",
    proofStatus: "Documented",
    featured: true,
  },
  {
    id: "ieee-activity-planning-2026",
    title: "IEEE Activity Planning Meeting",
    date: "24 March 2026",
    category: "Administrative",
    role: "Branch Chair; activity planning",
    organization: "IEEE Student Branch, BBDNIIT",
    description:
      "A meeting to plan upcoming workshops, seminars and technical events, assign responsibilities and discuss timelines and resources.",
    scale: "22 IEEE members and 4 guests",
    proofStatus: "Documented",
    featured: false,
  },
  {
    id: "akhil-jyot-awareness-2026",
    title: "AKHIL JYOT 2026 – Awareness Drive",
    date: "07 April 2026",
    category: "Social",
    role: "IEEE Branch Chair; awareness initiative",
    organization: "IEEE Student Branch, BBDNIIT",
    description:
      "A class-to-class awareness drive encouraging students to contribute food, daily essentials and books for a donation initiative.",
    scale: "720 guest attendance and 10 IEEE members",
    proofStatus: "Documented",
    featured: true,
  },
  {
    id: "akhil-jyot-old-age-home-2026",
    title: "AKHIL JYOT 2026 – Old Age Home Visit",
    date: "12 April 2026",
    category: "Social",
    role: "IEEE Branch Chair; humanitarian initiative",
    organization: "IEEE Student Branch, BBDNIIT",
    description:
      "A humanitarian visit featuring interaction with elderly residents, cultural activities, Digital Dosti – Click & Smile, social awareness and tree plantation.",
    scale: "94 guest attendance and 8 IEEE members",
    proofStatus: "Documented",
    featured: true,
  },
  {
    id: "ieee-team-coordination-2026",
    title: "Strengthening Team Coordination & Professionalism",
    date: "21 May 2026",
    category: "Leadership",
    role: "Branch Chair; committee coordination",
    organization: "IEEE Student Branch, BBDNIIT",
    description:
      "An online committee meeting focused on work efficiency, communication, discipline, professionalism and team coordination.",
    scale: "22 IEEE members",
    proofStatus: "Documented",
    featured: false,
  },
  {
    id: "ieee-closing-ceremony-2026",
    title: "Closing Ceremony & Final Report Submission",
    date: "22 May 2026",
    category: "Administrative",
    role: "Branch Chair; final report submission",
    organization: "IEEE Student Branch, BBDNIIT",
    description:
      "A closing gathering recognizing the work of IEEE and IIIE members and formally submitting the session's activity report to faculty coordinators.",
    scale: "22 IEEE members and 4 guests",
    proofStatus: "Documented",
    featured: true,
  },

  {
    id: "ieee-membership-drive-2026",
    title: "IEEE Membership Drive 2026",
    date: "13 October 2026",
    category: "Leadership",
    role: "Host; IEEE Student Branch Chairperson",
    organization: "IEEE Student Branch, BBDNIIT",
    description:
      "An online membership drive introducing students to IEEE, its global network and professional opportunities, hosted through a virtual interactive session.",
    scale: "100+ connected; 92 participants till the end",
    proofStatus: "Documented",
    featured: true,
  },
];
