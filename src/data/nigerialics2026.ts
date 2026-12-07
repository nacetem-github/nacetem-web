import type { AnnouncementItem, EventItem } from '../types/content';
import type { NewsArticle } from './news';

/**
 * Official NigeriaLics 2026 publications (source: management-supplied flyers and videos, 7 Dec 2026).
 * These are built-in defaults: once an administrator edits a record in the CMS, the database copy wins.
 * The matching database seed is supabase/20261207_seed_nigerialics_2026.sql.
 */

const FLYERS = '/uploads/events/flyers/2026';
const VIDEOS = '/uploads/events/videos/2026';
const PUBLISHED_AT = '2026-12-07T00:00:00+01:00';
const SHARED_TAGS = ['NACETEM', 'NigeriaLics', 'AfricaLics', 'Innovation', 'Entrepreneurship', 'Digital Transformation', 'Economic Resilience', 'Research', 'Science and Technology', 'STI Policy', '2026'];
const HOST = 'National Centre for Technology Management (NACETEM)';
const LOCATION = 'Hybrid (physical and virtual) — hosted by the National Centre for Technology Management (NACETEM)';

export const NIGERIALICS_CONFERENCE_ID = 'nigerialics-conference-2026';
export const NIGERIALICS_PHD_ACADEMY_ID = 'nigerialics-phd-academy-2026';

export const nigeriaLicsConference2026: EventItem = {
  id: NIGERIALICS_CONFERENCE_ID,
  slug: NIGERIALICS_CONFERENCE_ID,
  title: 'Call for Papers: 2nd NigeriaLics Conference 2026',
  category: 'Conference',
  startDate: '2026-12-16',
  endDate: '2026-12-17',
  displayDate: '16 – 17 December 2026',
  date: '16 – 17 December 2026',
  description:
    'The National Centre for Technology Management (NACETEM), with support from the AfricaLics Secretariat, invites researchers, scholars, policymakers and practitioners to participate in the 2nd NigeriaLics Conference, scheduled for 16–17 December 2026. The hybrid conference will explore the role of innovation, entrepreneurship and digital transformation in advancing economic resilience. The deadline for abstract submission is 7 December 2026.',
  location: LOCATION,
  host: HOST,
  partners: ['AfricaLics Secretariat'],
  format: 'Hybrid',
  theme: 'Advancing Economic Resilience through Innovation, Entrepreneurship, and Digital Transformation',
  submissionDeadline: '2026-12-07',
  submissionLabel: 'Abstract submission',
  details: [
    'The National Centre for Technology Management (NACETEM), with support from the AfricaLics Secretariat, announces the 2nd NigeriaLics Conference 2026 and invites submissions from researchers, academics, policymakers and development practitioners.',
    '## Conference Objectives',
    'The conference aims to:',
    '- Promote interdisciplinary research on innovation and development.',
    '- Explore how innovation can enhance economic resilience.',
    '## Key Sub-Themes',
    '1. Innovation Systems and Economic Resilience.',
    '2. Entrepreneurship and SME Development.',
    '3. Digital Transformation and Emerging Technologies.',
    '4. Innovation for Sustainable Development.',
    '5. Innovation in Key Economic Sectors.',
    '6. Inclusive Innovation and Social Transformation.',
    '7. Digital Transformation in Public Policy and Governance.',
    '8. Skills, Learning, and Human Capital for Innovation.',
    '## Who Should Participate?',
    'Researchers, scholars, policymakers and practitioners in innovation and development.',
    '## Types of Submissions',
    '- Full Research Papers',
    '- Extended Abstracts',
    '- Policy Papers',
    '- Case Studies',
    '## Abstract Submission Guidelines',
    'Abstracts should contain between 500 and 800 words and include:',
    '- Title',
    '- Background',
    '- Objectives',
    '- Methodology',
    '- Key findings',
    '- Three to five keywords',
    'Join us in advancing research, innovation and sustainable economic development in Nigeria and across Africa.',
  ].join('\n'),
  contactPersons: ['Engr. Joseph Otejere', 'Maruf Sanni'],
  contactEmails: ['jotejere@yahoo.co.uk', 'marufsanni@gmail.com'],
  flyerUrl: `${FLYERS}/nigerialics-conference-2026/nigerialics-conference-2026.jpg`,
  flyerAlt: 'Official call for papers flyer for the 2nd NigeriaLics Conference 2026 hosted by NACETEM.',
  videoUrl: `${VIDEOS}/nigerialics-conference-2026/nigerialics-conference-2026.mp4`,
  videoTitle: '2nd NigeriaLics Conference 2026 — Official Promotional Video',
  videoPosterUrl: `${VIDEOS}/nigerialics-conference-2026/nigerialics-conference-2026-poster.jpg`,
  relatedEventId: NIGERIALICS_PHD_ACADEMY_ID,
  seoTitle: '2nd NigeriaLics Conference 2026 | NACETEM',
  seoDescription:
    'Join the 2nd NigeriaLics Conference hosted by NACETEM on 16–17 December 2026, exploring innovation, entrepreneurship, digital transformation and economic resilience.',
  tags: [...SHARED_TAGS, 'Conference'],
  status: 'published',
  featured: true,
  publishedAt: PUBLISHED_AT,
};

export const nigeriaLicsPhdAcademy2026: EventItem = {
  id: NIGERIALICS_PHD_ACADEMY_ID,
  slug: NIGERIALICS_PHD_ACADEMY_ID,
  title: 'Call for Applications: 2nd NigeriaLics PhD Academy 2026',
  category: 'Academic Programme',
  startDate: '2026-12-14',
  endDate: '2026-12-15',
  displayDate: '14 – 15 December 2026',
  date: '14 – 15 December 2026',
  description:
    'The National Centre for Technology Management (NACETEM), with support from the AfricaLics Secretariat, invites applications for the 2nd NigeriaLics PhD Academy, scheduled for 14–15 December 2026. The hybrid programme aims to strengthen doctoral research, provide expert academic feedback and foster research collaboration among African scholars. The deadline for extended abstract submission is 7 December 2026.',
  location: LOCATION,
  host: HOST,
  partners: ['AfricaLics Secretariat'],
  format: 'Hybrid',
  theme: 'Driving Economic Resilience through Innovation, Entrepreneurship and Digital Transformation',
  submissionDeadline: '2026-12-07',
  submissionLabel: 'Extended abstract submission',
  details: [
    'The National Centre for Technology Management (NACETEM), with support from the AfricaLics Secretariat, announces the 2nd NigeriaLics PhD Academy 2026.',
    'The Academy is designed to strengthen doctoral research, provide academic feedback, connect emerging researchers with leading scholars and build sustainable research networks.',
    '## Purpose of the Academy',
    '- Strengthen doctoral research.',
    '- Provide academic feedback.',
    '- Connect participants with leading scholars.',
    '- Build research networks and encourage academic collaboration.',
    '## Who Should Apply?',
    '- PhD students enrolled in African universities.',
    '- Researchers in innovation and development studies.',
    '- Scholars focused on science, technology and innovation (STI) policy.',
    'Female scholars and researchers from underrepresented regions are strongly encouraged to apply.',
    '## Application Package',
    'Interested applicants are required to submit:',
    '1. Extended abstract (maximum of five pages).',
    '2. Curriculum Vitae (maximum of two pages).',
    '3. Cover letter.',
    'The Academy provides an opportunity for emerging researchers to strengthen their academic capabilities, engage with leading scholars and contribute to Africa\'s innovation and development landscape.',
  ].join('\n'),
  contactPersons: ['Engr. Joseph Otejere', 'Prof. Joe Amadi-Echendu', 'Maruf Sanni'],
  contactEmails: ['marufsanni@gmail.com', 'jotejere@yahoo.co.uk'],
  flyerUrl: `${FLYERS}/nigerialics-phd-academy-2026/nigerialics-phd-academy-2026.jpg`,
  flyerAlt: 'Official call for applications flyer for the 2nd NigeriaLics PhD Academy 2026 hosted by NACETEM.',
  videoUrl: `${VIDEOS}/nigerialics-phd-academy-2026/nigerialics-phd-academy-2026.mp4`,
  videoTitle: '2nd NigeriaLics PhD Academy 2026 — Official Promotional Video',
  videoPosterUrl: `${VIDEOS}/nigerialics-phd-academy-2026/nigerialics-phd-academy-2026-poster.jpg`,
  relatedEventId: NIGERIALICS_CONFERENCE_ID,
  seoTitle: '2nd NigeriaLics PhD Academy 2026 | NACETEM',
  seoDescription:
    'Explore the 2nd NigeriaLics PhD Academy hosted by NACETEM on 14–15 December 2026, strengthening doctoral research and African innovation networks.',
  tags: [...SHARED_TAGS, 'PhD Academy'],
  status: 'published',
  featured: true,
  publishedAt: PUBLISHED_AT,
};

export const nigeriaLicsEvents2026: EventItem[] = [nigeriaLicsPhdAcademy2026, nigeriaLicsConference2026];

export const nigeriaLicsAnnouncement2026: AnnouncementItem = {
  id: 'nigerialics-2026-announcement',
  title: 'NACETEM Hosts NigeriaLics 2026',
  message:
    'With support from the AfricaLics Secretariat, NACETEM announces the 2nd NigeriaLics PhD Academy (14–15 December 2026) and the 2nd NigeriaLics Conference (16–17 December 2026) — advancing economic resilience through innovation, entrepreneurship and digital transformation.',
  category: 'event',
  actionLabel: 'View PhD Academy',
  actionUrl: `/events/${NIGERIALICS_PHD_ACADEMY_ID}`,
  secondaryActionLabel: 'View Conference',
  secondaryActionUrl: `/events/${NIGERIALICS_CONFERENCE_ID}`,
  startsAt: PUBLISHED_AT,
  endsAt: '2026-12-17T23:59:59+01:00',
  priority: 150,
  status: 'published',
  featured: true,
  publishedAt: PUBLISHED_AT,
};

export const nigeriaLicsNews2026: NewsArticle[] = [
  {
    id: 'nigerialics-phd-academy-2026-announcement',
    title: 'NACETEM Announces the 2nd NigeriaLics PhD Academy 2026: Call for Applications',
    slug: 'nacetem-announces-2nd-nigerialics-phd-academy-2026-call-for-applications',
    category: 'Events',
    date: 'December 7, 2026',
    summary:
      'The National Centre for Technology Management (NACETEM), with support from the AfricaLics Secretariat, invites applications for the 2nd NigeriaLics PhD Academy, scheduled for 14–15 December 2026. The hybrid programme aims to strengthen doctoral research, provide expert academic feedback and foster research collaboration among African scholars. The deadline for extended abstract submission is 7 December 2026.',
    content: [
      'The National Centre for Technology Management (NACETEM), with support from the AfricaLics Secretariat, invites applications for the 2nd NigeriaLics PhD Academy, scheduled for 14–15 December 2026.',
      'Themed "Driving Economic Resilience through Innovation, Entrepreneurship and Digital Transformation", the hybrid programme aims to strengthen doctoral research, provide expert academic feedback and foster research collaboration among African scholars.',
      'PhD students enrolled in African universities, researchers in innovation and development studies, and scholars focused on science, technology and innovation (STI) policy are invited to apply. Female scholars and researchers from underrepresented regions are strongly encouraged to apply.',
      'The deadline for extended abstract submission is 7 December 2026. Full details of the application package and contact information are available on the event page.',
    ],
    image: '/uploads/events/flyers/2026/nigerialics-phd-academy-2026/nigerialics-phd-academy-2026.jpg',
    imageAlt: 'Official call for applications flyer for the 2nd NigeriaLics PhD Academy 2026 hosted by NACETEM.',
    eventSlug: 'nigerialics-phd-academy-2026',
  },
  {
    id: 'nigerialics-conference-2026-announcement',
    title: 'NACETEM Announces the 2nd NigeriaLics Conference 2026: Call for Papers',
    slug: 'nacetem-announces-2nd-nigerialics-conference-2026-call-for-papers',
    category: 'Events',
    date: 'December 7, 2026',
    summary:
      'The National Centre for Technology Management (NACETEM), with support from the AfricaLics Secretariat, invites researchers, scholars, policymakers and practitioners to participate in the 2nd NigeriaLics Conference, scheduled for 16–17 December 2026. The hybrid conference will explore the role of innovation, entrepreneurship and digital transformation in advancing economic resilience. The deadline for abstract submission is 7 December 2026.',
    content: [
      'The National Centre for Technology Management (NACETEM), with support from the AfricaLics Secretariat, invites researchers, scholars, policymakers and practitioners to participate in the 2nd NigeriaLics Conference, scheduled for 16–17 December 2026.',
      'Themed "Advancing Economic Resilience through Innovation, Entrepreneurship, and Digital Transformation", the hybrid conference will explore the role of innovation, entrepreneurship and digital transformation in advancing economic resilience.',
      'The conference welcomes full research papers, extended abstracts, policy papers and case studies across eight sub-themes, from innovation systems and SME development to digital transformation in public policy and governance.',
      'The deadline for abstract submission is 7 December 2026. Full details of the sub-themes, submission guidelines and contact information are available on the event page.',
    ],
    image: '/uploads/events/flyers/2026/nigerialics-conference-2026/nigerialics-conference-2026.jpg',
    imageAlt: 'Official call for papers flyer for the 2nd NigeriaLics Conference 2026 hosted by NACETEM.',
    eventSlug: 'nigerialics-conference-2026',
  },
];
