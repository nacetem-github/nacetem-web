import type { ResearchFeature } from '../data/cyphercrescentFeature';

export type ContentStatus = 'draft' | 'published';

export interface ManagedFields {
  id: string;
  status: ContentStatus;
  featured: boolean;
  publishedAt: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface NewsItem extends ManagedFields {
  title: string;
  slug: string;
  category: string;
  author?: string;
  summary: string;
  content: string[];
  image: string;
  imageAlt: string;
  sourceFileUrl?: string;
  relatedPublicationsUrl?: string;
  feature?: ResearchFeature;
  /** Slug of a related event; adds a "View Event" link to the article. */
  eventSlug?: string;
}

export interface GalleryItem extends ManagedFields {
  title: string;
  imageUrl: string;
  /** Backwards-compatible display alias. */
  url: string;
  imageAlt: string;
  album: string;
  images?: Array<{
    src: string;
    alt: string;
  }>;
  eventDate?: string;
  location?: string;
}

export interface EventItem extends ManagedFields {
  title: string;
  slug: string;
  startDate: string;
  endDate?: string;
  displayDate: string;
  /** Backwards-compatible display alias. */
  date: string;
  time?: string;
  description: string;
  location: string;
  host?: string;
  facilitator?: string;
  partners?: string[];
  format?: string;
  flyerUrl?: string;
  fee?: string;
  contactPhones?: string[];
  contactEmail?: string;
  actionUrl?: string;
  actionLabel?: string;
  onlineViewingUrl?: string;
  onlineNotesUrl?: string;
  onlineChatUrl?: string;
  onlineMeetingId?: string;
  onlinePasscode?: string;
  sourceFileUrl?: string;
  /** Short category label, e.g. "Conference". */
  category?: string;
  theme?: string;
  /** YYYY-MM-DD; treated as the end of that day in Africa/Lagos. */
  submissionDeadline?: string;
  /** What the deadline applies to, e.g. "Abstract submission". */
  submissionLabel?: string;
  /**
   * Structured body text. Lines starting with "## " are section headings,
   * "- " are bullets, "1. " are numbered items; other lines are paragraphs.
   * Rendered as plain text (never as HTML).
   */
  details?: string;
  contactPersons?: string[];
  contactEmails?: string[];
  flyerAlt?: string;
  videoUrl?: string;
  videoTitle?: string;
  videoPosterUrl?: string;
  relatedEventId?: string;
  seoTitle?: string;
  seoDescription?: string;
  tags?: string[];
}

export interface SeminarItem extends ManagedFields {
  title: string;
  presenter: string;
  seminarDate: string;
  year: number;
  category?: string;
  summary?: string;
  registrationUrl?: string;
  meetingUrl?: string;
  presentationUrl?: string;
  presentationSize?: string;
  videoUrl?: string;
  imageUrl?: string;
}

export type PublicationType = 'policy-brief' | 'technical-report' | 'newsletter' | 'other';

export interface PublicationItem extends ManagedFields {
  title: string;
  type: PublicationType;
  year: number;
  summary: string;
  author?: string;
  fileUrl?: string;
  fileSize?: string;
  coverImageUrl?: string;
}

export type VideoType = 'impact' | 'programme-webinar' | 'both';

export interface VideoItem extends ManagedFields {
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  videoType: VideoType;
  programSlug?: string;
  webinarDate?: string;
  presenter?: string;
  displayOrder: number;
}

export type AnnouncementCategory = 'scholarship' | 'admission' | 'event' | 'general';

export interface AnnouncementItem extends ManagedFields {
  title: string;
  message: string;
  category: AnnouncementCategory;
  actionLabel?: string;
  actionUrl?: string;
  secondaryActionLabel?: string;
  secondaryActionUrl?: string;
  startsAt: string;
  endsAt: string;
  priority: number;
}

export type CmsContentType = 'news' | 'event' | 'gallery' | 'seminar' | 'publication' | 'video' | 'announcement';
