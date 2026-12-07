import { useEffect } from 'react';
import {
  ArrowLeft, ArrowRight, BadgeCheck, Calendar, ChevronRight, Clock, Download, ExternalLink, FileText, Lightbulb, Mail, MapPin,
  MonitorPlay, Phone, PlayCircle, Send, Tag, UserRound, Users, Video,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useData } from '../contexts/DataContext';
import type { EventItem } from '../types/content';
import {
  eventFallbackImages, formatEventTime, formatIsoDateLong, getEventSlug, isSubmissionOpen, parseEventDetails,
} from '../utils/eventUtils';

const SITE_URL = 'https://www.nacetem.gov.ng';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const primaryButton = 'inline-flex min-h-12 w-full items-center justify-center rounded-[6px] bg-emerald-700 px-5 py-3 text-center text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2';
const secondaryButton = 'inline-flex min-h-12 w-full items-center justify-center rounded-[6px] border border-emerald-700 bg-white px-5 py-3 text-center text-xs font-bold uppercase tracking-widest text-emerald-800 transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2';
const onlineButton = 'inline-flex min-h-12 w-full items-center justify-center rounded-[6px] border border-sky-700 bg-white px-5 py-3 text-center text-xs font-bold uppercase tracking-widest text-sky-900 transition-colors hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2';

const absoluteUrl = (value: string) => (/^https?:\/\//i.test(value) ? value : `${SITE_URL}${value.startsWith('/') ? '' : '/'}${value}`);
const mailto = (emails: string[], subject: string) => `mailto:${emails.join(',')}?subject=${encodeURIComponent(subject)}`;
const shortTitle = (title: string) => title.replace(/^Call for (Papers|Applications):\s*/i, '');

/** Sets per-page title, description, Open Graph, canonical and Schema.org Event data; restores on unmount. */
function useEventSeo(event: EventItem | undefined) {
  useEffect(() => {
    if (!event) return;
    const slug = getEventSlug(event);
    const url = `${SITE_URL}/events/${slug}`;
    const title = event.seoTitle || `${shortTitle(event.title)} | NACETEM`;
    const description = event.seoDescription || event.description;
    const image = event.flyerUrl ? absoluteUrl(event.flyerUrl) : undefined;
    const previousTitle = document.title;
    const created: Element[] = [];
    const restored: Array<[Element, string | null]> = [];

    const setMeta = (attr: 'name' | 'property', key: string, content?: string) => {
      if (!content) return;
      let element = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (element) restored.push([element, element.getAttribute('content')]);
      else { element = document.createElement('meta'); element.setAttribute(attr, key); document.head.appendChild(element); created.push(element); }
      element.setAttribute('content', content);
    };

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'keywords', event.tags?.join(', '));
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', 'National Centre for Technology Management (NACETEM)');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', image);
    setMeta('property', 'og:image:alt', event.flyerAlt);
    setMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', image);

    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = url;
    document.head.appendChild(canonical);
    created.push(canonical);

    if (/^\d{4}-\d{2}-\d{2}$/.test(event.startDate)) {
      const format = (event.format ?? '').toLowerCase();
      const attendanceMode = format.includes('hybrid') || format.includes('+') ? 'MixedEventAttendanceMode' : format.includes('virtual') ? 'OnlineEventAttendanceMode' : 'OfflineEventAttendanceMode';
      const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: shortTitle(event.title),
        description,
        startDate: event.startDate,
        endDate: event.endDate || event.startDate,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: `https://schema.org/${attendanceMode}`,
        url,
        ...(image ? { image: [image] } : {}),
        location: { '@type': 'Place', name: event.host || 'National Centre for Technology Management (NACETEM)' },
        organizer: { '@type': 'Organization', name: 'National Centre for Technology Management (NACETEM)', url: SITE_URL },
        ...(event.partners?.length ? { sponsor: event.partners.map((name) => ({ '@type': 'Organization', name })) } : {}),
        ...(event.tags?.length ? { keywords: event.tags.join(', ') } : {}),
      };
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
      created.push(script);
    }

    return () => {
      document.title = previousTitle;
      created.forEach((element) => element.remove());
      restored.forEach(([element, content]) => (content === null ? element.removeAttribute('content') : element.setAttribute('content', content)));
    };
  }, [event]);
}

export default function EventDetail() {
  const { slug } = useParams();
  const { events } = useData();
  const event = events.find((item) => getEventSlug(item) === slug);
  useEventSeo(event);

  if (!event) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-32 font-sans">
        <div className="mx-auto max-w-3xl rounded-[11px] border border-slate-200 bg-white p-10 text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gold">Event Not Found</p>
          <h1 className="mb-6 text-3xl font-serif text-slate-900">This event could not be found.</h1>
          <Link to="/events" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-emerald-700">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const eventImage = event.flyerUrl ?? eventFallbackImages[0];
  const storedActions = JSON.parse(window.localStorage.getItem('nacetem-event-actions') ?? '{}');
  const storedAction = storedActions[event.id] as { actionUrl?: string; actionLabel?: string } | undefined;
  const actionUrl = event.actionUrl ?? storedAction?.actionUrl;
  const actionLabel = event.actionLabel ?? storedAction?.actionLabel ?? 'Register / Join Event';

  const blocks = parseEventDetails(event.details);
  const submissionOpen = isSubmissionOpen(event);
  const deadlineText = formatIsoDateLong(event.submissionDeadline);
  const contactEmails = [...(event.contactEmails ?? []), ...(event.contactEmail && !event.contactEmails?.includes(event.contactEmail) ? [event.contactEmail] : [])];
  const displayTitle = shortTitle(event.title);
  const isApplication = /application/i.test(event.title) || /application/i.test(event.submissionLabel ?? '');
  const submitLabel = isApplication ? 'Submit Application' : 'Submit Abstract';
  const submitSubject = `${isApplication ? 'Application' : 'Abstract Submission'} – ${displayTitle}`;
  const enquiryLabel = isApplication ? 'Send Application Enquiry' : 'Contact Organisers';
  const relatedEvent = event.relatedEventId ? events.find((item) => item.id === event.relatedEventId && item.status === 'published') : undefined;
  const showComingSoon = !actionUrl && contactEmails.length === 0 && !event.submissionDeadline;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <section className="relative overflow-hidden bg-slate-900 pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="absolute inset-0">
          <img src={eventImage} alt="" className="h-full w-full object-cover opacity-25 mix-blend-overlay" aria-hidden="true" loading="eager" decoding="async" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/85 to-slate-900/40"></div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-300">
              <li><Link to="/" className="hover:text-gold focus-visible:text-gold focus-visible:outline-none">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link to="/events" className="hover:text-gold focus-visible:text-gold focus-visible:outline-none">Events</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="max-w-[16rem] truncate text-gold sm:max-w-md">{displayTitle}</li>
            </ol>
          </nav>
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="max-w-4xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-widest text-gold">{event.category ? `${event.category} · Event Details` : 'Event Details'}</p>
            <h1 className="text-4xl font-serif leading-tight text-white md:text-5xl lg:text-6xl">{event.title}</h1>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white"><Calendar aria-hidden="true" className="mr-2 h-3.5 w-3.5 text-gold" />{event.date}</span>
              <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white"><Video aria-hidden="true" className="mr-2 h-3.5 w-3.5 text-gold" />{event.format ?? 'Hybrid'} Event</span>
              {event.submissionDeadline && (
                submissionOpen
                  ? <span className="inline-flex items-center rounded-full bg-gold px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-900"><Clock aria-hidden="true" className="mr-2 h-3.5 w-3.5" />{event.submissionLabel ?? 'Submission'} deadline: {deadlineText}</span>
                  : <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-200"><Clock aria-hidden="true" className="mr-2 h-3.5 w-3.5" />Submissions closed {deadlineText}</span>
              )}
            </div>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-100/90">{event.description}</p>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-8">
          {/* Main column */}
          <div className="min-w-0 space-y-10">
            <motion.figure initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="overflow-hidden rounded-[11px] border border-slate-200 bg-slate-900">
              {event.flyerUrl ? (
                <a href={event.flyerUrl} target="_blank" rel="noopener noreferrer" className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold" aria-label={`Open the full-size ${displayTitle} flyer in a new tab`}>
                  <img src={event.flyerUrl} alt={event.flyerAlt ?? `${event.title} flyer`} className="mx-auto h-auto max-h-[1100px] w-full object-contain" loading="eager" decoding="async" />
                </a>
              ) : (
                <div className="flex min-h-[460px] flex-col items-center justify-center bg-emerald-950 px-8 text-center text-white">
                  <Calendar className="mb-5 h-12 w-12 text-gold" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold">NACETEM Event</p>
                  <p className="mt-4 text-2xl font-serif">Flyer Coming Soon</p>
                </div>
              )}
              {event.flyerUrl && <figcaption className="bg-white px-5 py-3 text-xs text-slate-600">Official event flyer — select the image to view it at full size.</figcaption>}
            </motion.figure>

            <div className="rounded-[11px] border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <h2 className="mb-4 text-2xl font-serif text-slate-900">About This Event</h2>
              {event.theme && (
                <div className="mb-6 rounded-[10px] border-l-4 border-gold bg-white p-5">
                  <p className="mb-2 flex items-center text-xs font-bold uppercase tracking-widest text-emerald-700"><Lightbulb aria-hidden="true" className="mr-2 h-4 w-4" />Theme</p>
                  <p className="font-serif text-xl leading-snug text-slate-900">{event.theme}</p>
                </div>
              )}
              {blocks.length ? <EventDetailBody blocks={blocks} /> : <p className="text-sm leading-relaxed text-slate-600">{event.description}</p>}
            </div>

            {event.onlineViewingUrl && (
              <div className="rounded-[11px] border border-sky-200 bg-sky-50 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-4 sm:flex-row">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-sky-800"><MonitorPlay aria-hidden="true" className="h-5 w-5" /></div>
                  <div className="min-w-0">
                    <h2 className="text-xl font-serif text-slate-900">Join this event online</h2>
                    <p className="mt-2 text-sm leading-7 text-slate-700">Join the programme online using the meeting link and credentials below.</p>
                    {(event.onlineMeetingId || event.onlinePasscode) && (
                      <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                        {event.onlineMeetingId && <div><dt className="font-bold text-slate-900">Meeting ID</dt><dd className="mt-1 break-words font-mono tabular-nums text-slate-700">{event.onlineMeetingId}</dd></div>}
                        {event.onlinePasscode && <div><dt className="font-bold text-slate-900">Passcode</dt><dd className="mt-1 break-words font-mono tabular-nums text-slate-700">{event.onlinePasscode}</dd></div>}
                      </dl>
                    )}
                  </div>
                </div>
              </div>
            )}

            {event.videoUrl && (
              <section id="promo-video" aria-labelledby="promo-video-title" className="scroll-mt-32 rounded-[11px] border border-slate-200 bg-white p-4 sm:p-6">
                <h2 id="promo-video-title" className="mb-4 flex items-start gap-2 text-xl font-serif text-slate-900">
                  <PlayCircle aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-emerald-700" />{event.videoTitle ?? `${displayTitle} — Promotional Video`}
                </h2>
                <div className="overflow-hidden rounded-[8px] bg-black">
                  <video controls playsInline preload="metadata" poster={event.videoPosterUrl} className="aspect-video h-auto w-full bg-black" aria-labelledby="promo-video-title">
                    <source src={event.videoUrl} type="video/mp4" />
                    Your browser cannot play this video. <a href={event.videoUrl} className="underline">Download the video</a> instead.
                  </video>
                </div>
              </section>
            )}

            {(contactEmails.length > 0 || event.contactPersons?.length || event.contactPhones?.length) && (
              <section aria-labelledby="enquiries-title" className="rounded-[11px] border border-slate-200 bg-white p-6 sm:p-8">
                <h2 id="enquiries-title" className="mb-5 text-2xl font-serif text-slate-900">Enquiries and Contact Information</h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  {event.contactPersons && event.contactPersons.length > 0 && (
                    <div>
                      <p className="mb-3 flex items-center text-xs font-bold uppercase tracking-widest text-emerald-700"><UserRound aria-hidden="true" className="mr-2 h-4 w-4" />Contact persons</p>
                      <ul className="space-y-2 text-sm text-slate-800">{event.contactPersons.map((person) => <li key={person} className="font-bold">{person}</li>)}</ul>
                    </div>
                  )}
                  {contactEmails.length > 0 && (
                    <div>
                      <p className="mb-3 flex items-center text-xs font-bold uppercase tracking-widest text-emerald-700"><Mail aria-hidden="true" className="mr-2 h-4 w-4" />Email</p>
                      <ul className="space-y-2 text-sm">{contactEmails.map((email) => <li key={email}><a href={mailto([email], `Enquiry – ${displayTitle}`)} className="break-all font-bold text-emerald-800 underline-offset-4 hover:underline">{email}</a></li>)}</ul>
                    </div>
                  )}
                  {event.contactPhones && event.contactPhones.length > 0 && (
                    <div>
                      <p className="mb-3 flex items-center text-xs font-bold uppercase tracking-widest text-emerald-700"><Phone aria-hidden="true" className="mr-2 h-4 w-4" />Phone</p>
                      <ul className="space-y-2 text-sm">{event.contactPhones.map((phone) => <li key={phone}><a href={`tel:${phone.replace(/\s+/g, '')}`} className="font-bold text-emerald-800 hover:underline">{phone}</a></li>)}</ul>
                    </div>
                  )}
                </div>
              </section>
            )}

            {relatedEvent && <RelatedEventCard event={relatedEvent} />}

            <Link to="/events" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-emerald-700 hover:text-emerald-900">
              <ArrowLeft aria-hidden="true" className="mr-2 h-4 w-4" /> Return to Events
            </Link>
          </div>

          {/* Sidebar */}
          <aside aria-label="Event summary" className="space-y-6 lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-[11px] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-xs font-bold uppercase tracking-widest text-gold">Event at a Glance</h2>
              <dl className="space-y-4 text-sm">
                <SidebarRow icon={Calendar} label="Date" value={event.date} />
                {event.time && <SidebarRow icon={Clock} label="Time" value={formatEventTime(event.time)} />}
                <SidebarRow icon={Video} label="Format" value={`${event.format ?? 'Hybrid'} Event`} />
                {!event.host || !event.location.includes(event.host) ? <SidebarRow icon={MapPin} label="Location" value={event.location} /> : null}
                {event.host && <SidebarRow icon={UserRound} label="Host institution" value={event.host} />}
                {event.facilitator && <SidebarRow icon={UserRound} label="Facilitator" value={event.facilitator} />}
                {event.partners && event.partners.length > 0 && <SidebarRow icon={Users} label="Partners and supporters" value={event.partners.join(', ')} />}
                {event.fee && <SidebarRow icon={Tag} label="Fee" value={event.fee} />}
              </dl>
            </div>

            {event.submissionDeadline && (
              submissionOpen ? (
                <div className="rounded-[11px] border border-gold/60 bg-gold/10 p-6">
                  <p className="mb-2 flex items-center text-xs font-bold uppercase tracking-widest text-slate-900"><Clock aria-hidden="true" className="mr-2 h-4 w-4" />{event.submissionLabel ?? 'Submission'} deadline</p>
                  <p className="font-serif text-2xl text-slate-900">{deadlineText}</p>
                  <p className="mt-2 text-xs leading-5 text-slate-700">Submissions close at the end of the day, West Africa Time (WAT).</p>
                </div>
              ) : (
                <div role="status" className="rounded-[11px] border border-slate-200 bg-slate-100 p-6">
                  <p className="mb-2 flex items-center text-xs font-bold uppercase tracking-widest text-slate-700"><Clock aria-hidden="true" className="mr-2 h-4 w-4" />Submission deadline passed</p>
                  <p className="text-sm leading-6 text-slate-700">The {(event.submissionLabel ?? 'submission').toLowerCase()} deadline of {deadlineText} has passed. Event information remains available below; please contact the organisers with any enquiries.</p>
                </div>
              )
            )}

            <div className="grid gap-3">
              {actionUrl && <a href={actionUrl} target="_blank" rel="noopener noreferrer" className={primaryButton}><ExternalLink aria-hidden="true" className="mr-2 h-4 w-4" /> {actionLabel}</a>}
              {!actionUrl && submissionOpen && contactEmails.length > 0 && (
                <a href={mailto(contactEmails, submitSubject)} className={primaryButton}><Send aria-hidden="true" className="mr-2 h-4 w-4" /> {submitLabel}</a>
              )}
              {event.flyerUrl && (
                <a href={event.flyerUrl} download className={secondaryButton}><Download aria-hidden="true" className="mr-2 h-4 w-4" /> Download Official Flyer</a>
              )}
              {event.videoUrl && <a href="#promo-video" className={secondaryButton}><PlayCircle aria-hidden="true" className="mr-2 h-4 w-4" /> Watch Promotional Video</a>}
              {contactEmails.length > 0 && (
                <a href={mailto(contactEmails, `Enquiry – ${displayTitle}`)} className={secondaryButton}><Mail aria-hidden="true" className="mr-2 h-4 w-4" /> {enquiryLabel}</a>
              )}
              {event.sourceFileUrl && (
                <a href={event.sourceFileUrl} target="_blank" rel="noopener noreferrer" className={secondaryButton}><FileText aria-hidden="true" className="mr-2 h-4 w-4" /> Download Event File</a>
              )}
              {event.onlineViewingUrl && <a href={event.onlineViewingUrl} target="_blank" rel="noopener noreferrer" className={onlineButton}><MonitorPlay aria-hidden="true" className="mr-2 h-4 w-4" /> Join Online</a>}
              {event.onlineNotesUrl && <a href={event.onlineNotesUrl} target="_blank" rel="noopener noreferrer" className={onlineButton}><ExternalLink aria-hidden="true" className="mr-2 h-4 w-4" /> Join and Take Notes</a>}
              {event.onlineChatUrl && <a href={event.onlineChatUrl} target="_blank" rel="noopener noreferrer" className={onlineButton}><ExternalLink aria-hidden="true" className="mr-2 h-4 w-4" /> Open Meeting Chat</a>}
              {showComingSoon && (
                <button type="button" disabled className="inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center rounded-[6px] bg-slate-200 px-5 py-3 text-center text-xs font-bold uppercase tracking-widest text-slate-500">
                  <Video aria-hidden="true" className="mr-2 h-4 w-4" /> Registration Link Coming Soon
                </button>
              )}
              {relatedEvent && (
                <Link to={`/events/${getEventSlug(relatedEvent)}`} className={secondaryButton}>View Related Event <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" /></Link>
              )}
              <Link to="/events" className="inline-flex min-h-12 w-full items-center justify-center rounded-[6px] border border-slate-300 px-5 py-3 text-center text-xs font-bold uppercase tracking-widest text-slate-700 transition-colors hover:border-emerald-700 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2">
                All Events
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

function EventDetailBody({ blocks }: { blocks: ReturnType<typeof parseEventDetails> }) {
  return (
    <div className="space-y-4 text-sm leading-7 text-slate-700">
      {blocks.map((block, index) => {
        if (block.kind === 'heading') return <h3 key={index} className="pt-4 font-serif text-xl text-slate-900">{block.text}</h3>;
        if (block.kind === 'paragraph') return <p key={index}>{block.text}</p>;
        const ListTag = block.ordered ? 'ol' : 'ul';
        return (
          <ListTag key={index} className="space-y-2">
            {block.items.map((item, itemIndex) => (
              <li key={item} className="flex items-start gap-3">
                {block.ordered
                  ? <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-[11px] font-bold text-white">{itemIndex + 1}</span>
                  : <BadgeCheck aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-emerald-700" />}
                <span>{item}</span>
              </li>
            ))}
          </ListTag>
        );
      })}
    </div>
  );
}

function RelatedEventCard({ event }: { event: EventItem }) {
  return (
    <section aria-labelledby="related-event-title" className="overflow-hidden rounded-[11px] border border-slate-200 bg-white">
      <div className="grid grid-cols-[96px_minmax(0,1fr)] gap-0 sm:grid-cols-[140px_minmax(0,1fr)]">
        <div className="bg-slate-100">
          {event.flyerUrl && <img src={event.flyerUrl} alt="" aria-hidden="true" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />}
        </div>
        <div className="p-5 sm:p-6">
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-gold">Related Event</p>
          <h2 id="related-event-title" className="font-serif text-xl leading-tight text-slate-900">{event.title}</h2>
          <p className="mt-2 flex items-center text-xs font-bold uppercase tracking-wider text-emerald-700"><Calendar aria-hidden="true" className="mr-2 h-3.5 w-3.5" />{event.date}</p>
          <Link to={`/events/${getEventSlug(event)}`} className="mt-4 inline-flex items-center text-xs font-bold uppercase tracking-widest text-slate-900 hover:text-emerald-700">
            View Event <ArrowRight aria-hidden="true" className="ml-1 h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function SidebarRow({ icon: Icon, label, value }: { icon: typeof Calendar; label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
      <div className="min-w-0">
        <dt className="text-[11px] font-bold uppercase tracking-widest text-slate-500">{label}</dt>
        <dd className="mt-0.5 break-words font-bold leading-snug text-slate-900">{value}</dd>
      </div>
    </div>
  );
}
