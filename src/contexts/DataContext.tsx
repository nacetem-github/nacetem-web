import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import { supabase } from '../lib/supabase';
import { assets } from '../assets';
import { newsArticles as seededNews, pinnedNewsIds } from '../data/news';
import { defaultPublications } from '../data/publications';
import { nigeriaLicsAnnouncement2026, nigeriaLicsEvents2026 } from '../data/nigerialics2026';
import type { AnnouncementItem, CmsContentType, EventItem, GalleryItem, NewsItem, PublicationItem, SeminarItem, VideoItem } from '../types/content';

export type { AnnouncementItem, EventItem, GalleryItem, NewsItem, PublicationItem, SeminarItem, VideoItem } from '../types/content';
type CmsItem = NewsItem | EventItem | GalleryItem | SeminarItem | PublicationItem | VideoItem | AnnouncementItem;
type Setter = Dispatch<SetStateAction<any[]>>;

const now = new Date().toISOString();
const defaultNews: NewsItem[] = seededNews.map((article, index) => ({ ...article, status: 'published', featured: index < 6 || article.id === 'cyphercrescent-final-report-featured-2026', publishedAt: article.date }));
const defaultGallery: GalleryItem[] = [
  { id: 'gallery-engagement', title: 'Institutional Engagement', imageUrl: assets.bayelsaNewsImage, imageAlt: 'NACETEM institutional engagement', album: 'Institutional Engagements' },
  { id: 'gallery-capacity', title: 'Capacity Development Session', imageUrl: assets.capacityImage, imageAlt: 'NACETEM capacity development session', album: 'Capacity Development' },
  { id: 'gallery-policy', title: 'STI Policy Programme', imageUrl: assets.policyImage, imageAlt: 'NACETEM STI policy programme', album: 'Policy Programmes' },
  { id: 'gallery-seminar', title: 'Research Seminar Series', imageUrl: assets.seminarImage, imageAlt: 'NACETEM research seminar', album: 'Seminar Series' },
  { id: 'gallery-dashboard', title: 'STI Dashboard & Databank', imageUrl: assets.dashboardImage, imageAlt: 'NACETEM STI Dashboard and Databank', album: 'Digital Platforms' },
  { id: 'gallery-media', title: 'Media Engagement', imageUrl: assets.ntaImage, imageAlt: 'NACETEM media engagement', album: 'Media Engagements' },
].map((item, index) => ({ ...item, url: item.imageUrl, status: 'published' as const, featured: index < 6, publishedAt: now }));
const defaultEvents: EventItem[] = [...nigeriaLicsEvents2026, {
  id: 'nigeria-eu-info-day-matchmaking-2026',
  title: 'Nigeria–EU Info Day and Matchmaking Event',
  slug: 'nigeria-eu-info-day-matchmaking-2026',
  startDate: '2026-11-11',
  displayDate: 'Wednesday, November 11, 2026',
  date: 'Wednesday, November 11, 2026',
  time: '12:00',
  description: 'Join NACETEM and the Ministry of Science, Technology and Innovation for an information day and matchmaking event connecting Nigerian and European research and innovation organisations. The programme will cover open calls under Horizon Europe, Erasmus+ and the European Solidarity Corps (ESC), networking opportunities, one-on-one matchmaking, and consortium requirements.',
  location: 'Obasanjo Hall, Head of the Civil Service of the Federation, Block A, Federal Secretariat Complex, Phase II, Shehu Shagari Way, Abuja; online via Zoom',
  host: 'National Centre for Technology Management (NACETEM) and the Ministry of Science, Technology and Innovation',
  format: 'In person + online',
  flyerUrl: '/uploads/events/flyers/2026/nigeria-eu-info-day-matchmaking/nigeria-eu-info-day-flyer.webp',
  actionUrl: 'https://forms.gle/PdN57ECnUAShoQPM9',
  actionLabel: 'Register Now',
  onlineViewingUrl: 'https://us06web.zoom.us/j/85628264048?pwd=3khJEkRXZVBMMsrEZEJMKFGRKnzmPS.1',
  onlineNotesUrl: 'https://us06web.zoom.us/j/85628264048?pwd=3khJEkRXZVBMMsrEZEJMKFGRKnzmPS.1&mynotes=on',
  onlineChatUrl: 'https://us06web.zoom.us/launch/jc/85628264048',
  onlineMeetingId: '856 2826 4048',
  onlinePasscode: '114944',
  status: 'published',
  featured: true,
  publishedAt: '2026-11-11T00:00:00+01:00',
}, {
  id: 'world-climate-simulation-your-turn-to-negotiate-2026', title: 'World Climate Simulation — Your Turn to Negotiate', slug: 'world-climate-simulation-your-turn-to-negotiate-2026',
  startDate: '2026-09-02', displayDate: 'September 2, 2026', date: 'September 2, 2026', time: '09:00',
  description: 'Take part in an interactive roleplaying exercise developed by Climate Interactive and MIT Sloan using the En-ROADS climate simulator. Participants will represent world leaders, government officials, industry leaders, and advocates as they negotiate a climate deal and experience what it takes to address one of the defining challenges of our time.',
  location: 'NACETEM Headquarters, Obafemi Awolowo University, Ile-Ife', host: 'Dr. Olushola Odusanya, NACETEM DG/CEO', facilitator: 'Prof. Stefano Armenia', format: 'In person + online viewing',
  partners: ['Climate Interactive', 'MIT Management Sustainability Initiative', 'System Dynamics Society Nigeria', 'System Dynamics Italian Chapter', 'IUL'],
  flyerUrl: '/uploads/events/flyers/2026/world-climate-simulation/world-climate-simulation-flyer.jpg', sourceFileUrl: '/uploads/events/flyers/2026/world-climate-simulation/world-climate-simulation-source.docx',
  actionUrl: 'https://forms.gle/mVQwRSBJohwQtdCT6', actionLabel: 'Register for the Simulation', onlineViewingUrl: 'https://us06web.zoom.us/j/83116776165?pwd=oZotVmmx5xGufq5ghWZrNuQpqUGPEb.1', onlineMeetingId: '831 1677 6165', onlinePasscode: '327757', status: 'published', featured: true, publishedAt: '2026-09-01',
}, {
  id: 'entrepreneurship-innovation-driving-organisation-change', title: 'Training Workshop on Entrepreneurship & Innovation: Driving Organisation Change from Within', slug: 'entrepreneurship-innovation-driving-organisation-change',
  startDate: '2026-06-22', endDate: '2026-06-26', displayDate: 'June 22 - 26, 2026', date: 'June 22 - 26, 2026', time: '9:00am - 3:00pm',
  description: 'A NACETEM training workshop for managers, team leaders, strategy and business development professionals, change management and HR professionals, aspiring entrepreneurs, and innovation champions across functions.',
  location: 'NACETEM South-West Office, 9 Kofo Abayomi Street, V.I. Lagos', format: 'Hybrid', flyerUrl: '/uploads/events/flyers/2026/entrepreneurship-innovation-driving-organisation-change/flyer.jpeg', fee: 'N300,000',
  contactPhones: ['07033091950', '08033640647'], contactEmail: 'nacetemsouthwest@gmail.com', status: 'published', featured: true, publishedAt: now,
}];
const defaultAnnouncements: AnnouncementItem[] = [nigeriaLicsAnnouncement2026, {
  id: 'nigeria-eu-info-day-matchmaking-announcement-2026',
  title: 'Nigeria–EU Info Day and Matchmaking Event — Today at 12:00 p.m. WAT',
  message: 'Join NACETEM and the Ministry of Science, Technology and Innovation to explore Horizon Europe, Erasmus+ and European Solidarity Corps open calls and matchmaking opportunities.',
  category: 'event',
  actionLabel: 'Register Now',
  actionUrl: 'https://forms.gle/PdN57ECnUAShoQPM9',
  startsAt: '2026-11-11T00:00:00+01:00',
  endsAt: '2026-11-11T12:00:00+01:00',
  priority: 200,
  status: 'published',
  featured: true,
  publishedAt: '2026-11-11T00:00:00+01:00',
}, {
  id: 'professional-mtech-digital-marketing-scholarship-2026',
  title: 'Promotional Scholarship Offer – Professional Master in Digital Marketing and Strategy',
  message: 'Apply by 20 August 2026. Classes commence on 29 August 2026.',
  category: 'scholarship',
  actionLabel: 'Register Now',
  actionUrl: 'https://forms.gle/8cY8X3nFC4yuRr2v9',
  startsAt: '2026-08-10T00:00:00+01:00',
  endsAt: '2026-08-20T23:59:59+01:00',
  priority: 100,
  status: 'published',
  featured: true,
  publishedAt: '2026-08-10',
}];
const defaultVideos: VideoItem[] = [{
  id: 'mtech-dms-webinar-2026',
  title: 'M.Tech - DMS Webinar',
  description: 'Webinar recording for the Professional Master in Digital Marketing and Strategy programme.',
  videoUrl: 'https://youtu.be/euaC_LDfxFw',
  videoType: 'programme-webinar',
  programSlug: 'professional-mtech-digital-marketing-strategy',
  displayOrder: 0,
  status: 'published',
  featured: true,
  publishedAt: '2026-08-10',
}];
const defaults = { news: defaultNews, event: defaultEvents, gallery: defaultGallery, seminar: [] as SeminarItem[], publication: defaultPublications, video: defaultVideos, announcement: defaultAnnouncements };
const key = (type: CmsContentType) => `nacetem-cms-${type}`;

function localItems<T>(type: CmsContentType, fallback: T[]): T[] {
  try { const value = localStorage.getItem(key(type)); return value ? JSON.parse(value) : fallback; } catch { return fallback; }
}
function withDefaultPublications(items: PublicationItem[]) {
  const ids = new Set(items.map((item) => item.id));
  return [...items, ...defaultPublications.filter((item) => !ids.has(item.id))];
}
function withDefaultVideos(items: VideoItem[]) {
  const ids = new Set(items.map((item) => item.id));
  return [...items, ...defaultVideos.filter((item) => !ids.has(item.id))];
}
function withDefaultEvents(items: EventItem[]) {
  const ids = new Set(items.map((item) => item.id));
  return [...items, ...defaultEvents.filter((item) => !ids.has(item.id))];
}
function withPinnedNews(items: NewsItem[]) {
  if (!items.length) return defaultNews;
  const ids = new Set(items.map((item) => item.id));
  // Keep the approved research feature consistent when an older copy is cached or served by the CMS.
  const currentItems = items.map((item) => {
    const feature = defaultNews.find((seed) => seed.id === item.id && seed.feature);
    return feature ? { ...item, title: feature.title, summary: feature.summary, content: feature.content,
      category: feature.category, feature: feature.feature, imageAlt: feature.imageAlt,
      sourceFileUrl: feature.sourceFileUrl, relatedPublicationsUrl: undefined } : item;
  });
  return [...currentItems, ...defaultNews.filter((item) => pinnedNewsIds.includes(item.id) && !ids.has(item.id))];
}
function withDefaultAnnouncements(items: AnnouncementItem[]) {
  const ids = new Set(items.map((item) => item.id));
  return [...items, ...defaultAnnouncements.filter((item) => !ids.has(item.id))];
}
function sortItems<T extends { featured: boolean; publishedAt: string }>(items: T[]) {
  return [...items].sort((a, b) => Number(b.featured) - Number(a.featured) || String(b.publishedAt).localeCompare(String(a.publishedAt)));
}

interface DataContextType {
  news: NewsItem[]; events: EventItem[]; gallery: GalleryItem[]; seminars: SeminarItem[]; publications: PublicationItem[]; videos: VideoItem[]; announcements: AnnouncementItem[]; isLoading: boolean;
  saveNews(item: NewsItem): Promise<void>; removeNews(id: string): Promise<void>;
  saveEvent(item: EventItem): Promise<void>; addEvent(item: EventItem): Promise<void>; updateEvent(item: EventItem): Promise<void>; removeEvent(id: string): Promise<void>;
  saveGalleryItem(item: GalleryItem): Promise<void>; addGalleryImage(item: GalleryItem): Promise<void>; removeGalleryImage(id: string): Promise<void>;
  saveSeminar(item: SeminarItem): Promise<void>; removeSeminar(id: string): Promise<void>;
  savePublication(item: PublicationItem): Promise<void>; removePublication(id: string): Promise<void>;
  saveVideo(item: VideoItem): Promise<void>; removeVideo(id: string): Promise<void>;
  saveAnnouncement(item: AnnouncementItem): Promise<void>; removeAnnouncement(id: string): Promise<void>;
}
const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [news, setNews] = useState(defaultNews); const [events, setEvents] = useState(defaultEvents); const [gallery, setGallery] = useState(defaultGallery);
  const [seminars, setSeminars] = useState<SeminarItem[]>([]); const [publications, setPublications] = useState<PublicationItem[]>(defaultPublications); const [isLoading, setIsLoading] = useState(true);
  const [videos, setVideos] = useState<VideoItem[]>(defaultVideos); const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(defaultAnnouncements);
  const setters: Record<CmsContentType, Setter> = { news: setNews, event: setEvents, gallery: setGallery, seminar: setSeminars, publication: setPublications, video: setVideos, announcement: setAnnouncements };

  useEffect(() => { (async () => {
    try {
      if (supabase) {
        const { data, error } = await supabase.from('cms_entries').select('id,type,data,created_at,updated_at');
        if (!error && data) {
          (Object.keys(setters) as CmsContentType[]).forEach((type) => {
            const items = data.filter((row) => row.type === type).map((row) => ({ ...row.data, id: row.id, createdAt: row.created_at, updatedAt: row.updated_at }));
            setters[type](type === 'news' ? withPinnedNews(items as NewsItem[]) : type === 'publication' ? withDefaultPublications(items as PublicationItem[]) : type === 'video' ? withDefaultVideos(items as VideoItem[]) : type === 'event' ? withDefaultEvents(items as EventItem[]) : type === 'announcement' ? withDefaultAnnouncements(items as AnnouncementItem[]) : items.length ? items : defaults[type]);
          });
          return;
        }
      }
      (Object.keys(setters) as CmsContentType[]).forEach((type) => {
        const items = localItems<any>(type, defaults[type] as any[]);
        setters[type](type === 'news' ? withPinnedNews(items) : type === 'publication' ? withDefaultPublications(items) : type === 'video' ? withDefaultVideos(items) : type === 'event' ? withDefaultEvents(items) : type === 'announcement' ? withDefaultAnnouncements(items) : items);
      });
    } finally { setIsLoading(false); }
  })(); }, []);

  async function save<T extends CmsItem>(type: CmsContentType, item: T) {
    const normalized = { ...item, updatedAt: new Date().toISOString() };
    setters[type]((current) => sortItems([normalized, ...current.filter((entry) => entry.id !== item.id)]));
    if (supabase) {
      const { id, createdAt: _created, updatedAt: _updated, ...data } = normalized as any;
      const { error } = await supabase.from('cms_entries').upsert({ id, type, data, updated_at: new Date().toISOString() });
      if (error) throw error;
    } else {
      const current = localItems<any>(type, defaults[type]).filter((entry) => entry.id !== item.id);
      localStorage.setItem(key(type), JSON.stringify(sortItems([normalized, ...current])));
    }
  }
  async function remove(type: CmsContentType, id: string) {
    setters[type]((current) => current.filter((item) => item.id !== id));
    if (supabase) { const { error } = await supabase.from('cms_entries').delete().eq('id', id).eq('type', type); if (error) throw error; }
    else localStorage.setItem(key(type), JSON.stringify(localItems<any>(type, defaults[type]).filter((item) => item.id !== id)));
  }

  return <DataContext.Provider value={{ news: sortItems(news), events: sortItems(events), gallery: sortItems(gallery), seminars: sortItems(seminars), publications: sortItems(publications), videos: sortItems(videos), announcements: sortItems(announcements), isLoading,
    saveNews: (x) => save('news', x), removeNews: (id) => remove('news', id), saveEvent: (x) => save('event', x), addEvent: (x) => save('event', x), updateEvent: (x) => save('event', x), removeEvent: (id) => remove('event', id),
    saveGalleryItem: (x) => save('gallery', x), addGalleryImage: (x) => save('gallery', x), removeGalleryImage: (id) => remove('gallery', id), saveSeminar: (x) => save('seminar', x), removeSeminar: (id) => remove('seminar', id), savePublication: (x) => save('publication', x), removePublication: (id) => remove('publication', id), saveVideo: (x) => save('video', x), removeVideo: (id) => remove('video', id), saveAnnouncement: (x) => save('announcement', x), removeAnnouncement: (id) => remove('announcement', id),
  }}>{children}</DataContext.Provider>;
}
export function useData() { const value = useContext(DataContext); if (!value) throw new Error('useData must be used within a DataProvider'); return value; }
