export interface SecondaryLink {
  label: string;
  url: string;
  ariaLabel: string;
}

export interface ProjectMeta {
  summary?: string;
  caseStudyUrl?: string;
  /** Overrides the primary language reported by GitHub. */
  language?: string | null;
  title?: string;
  liveUrl?: string;
  /** Label for the primary liveUrl button. Defaults to 'Live Demo'. */
  primaryLinkLabel?: string;
  /** Text-only secondary links (e.g. YouTube, Instagram) rendered with a trailing arrow. */
  secondaryLinks?: SecondaryLink[];
  imageUrl?: string;
  longDescription?: string;
  techStack?: string[];
}
