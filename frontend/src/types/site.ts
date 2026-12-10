export interface NavigationItem {
  label: string;
  to: string;
  external?: boolean;
}

export interface ProfileInfo {
  name: string;
  headline: string;
  location: string;
  email: string;
  phone?: string;
  address?: string;
  orcid: string;
  summary: string;
  interests: string[];
  skills: string[];
}

export interface ImpactHighlight {
  icon: string;
  value: string;
  label: string;
  detail: string;
}

export interface CareerStage {
  period: string;
  title: string;
  institution: string;
  institutionUrl?: string;
  location?: string;
  description: string;
  focusAreas: string[];
}

export type PublicationKind =
  | "Journal"
  | "Conference"
  | "Preprint"
  | "Book Chapter"
  | "Thesis"
  | "Technical Report"
  | "Article"
  | "Interview"
  | "Editorial"
  | "Review";

export interface PublicationInsight {
  slug: string;
  title: string;
  outlet: string;
  published: string;
  kind: PublicationKind;
  authors?: string;
  summary: string;
  tags: string[];
  doi?: string;
  link?: string;
  oneLiner: string;
  findings: string[];
  whyItMatters: string;
  takeaway: string;
  metrics: string[];
}

export interface ResearchProject {
  name: string;
  status: "Active" | "Planning" | "Completed";
  timeframe: string;
  role?: string;
  summary: string;
  stack: string[];
  outcomes: string[];
  link?: string;
}

export interface ContactLink {
  label: string;
  href?: string;
  icon: string;
  sublabel: string;
}

export interface EducationEntry {
  period: string;
  degree: string;
  institution: string;
  details: string;
}

export interface HonorEntry {
  year: string;
  title: string;
  issuer: string;
  description: string;
}

export interface CertificationEntry {
  year?: string;
  title: string;
  issuer: string;
  description: string;
}

export interface ExternalProfileLink {
  label: string;
  href?: string;
  icon: string;
  description: string;
  category: "Academic" | "Code" | "Professional" | "Personal";
}

export interface ResearchService {
  title: string;
  icon: string;
  audience?: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface ResearchCollaboration {
  name: string;
  note: string;
  url?: string;
}

export interface ConsultingOffering {
  title: string;
  icon: string;
  scope: string;
  description: string;
}

export interface ConsultingShowcase {
  name: string;
  role: string;
  timeframe: string;
  summary: string;
  stack: string[];
  outcomes: string[];
  link: string;
}

export interface ConsultingClient {
  name: string;
  note: string;
  url?: string;
}

export interface SiteContent {
  navItems: NavigationItem[];
  profile: ProfileInfo;
  impactHighlights: ImpactHighlight[];
  careerStages: CareerStage[];
  publicationInsights: PublicationInsight[];
  projects: ResearchProject[];
  education: EducationEntry[];
  honors: HonorEntry[];
  certifications: CertificationEntry[];
  externalProfiles: ExternalProfileLink[];
  services: ResearchService[];
  infrastructure: ResearchService[];
  researchCollaborations: ResearchCollaboration[];
  consultingOfferings: ConsultingOffering[];
  consultingShowcase: ConsultingShowcase;
  consultingClients: ConsultingClient[];
  contactLinks: ContactLink[];
}
