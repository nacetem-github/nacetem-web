import { Clock } from 'lucide-react';
import type { EventItem } from '../types/content';
import { formatIsoDateLong, isSubmissionOpen } from '../utils/eventUtils';

/** Deadline-aware badge; renders nothing for events without a submission deadline. */
export function SubmissionDeadlineBadge({ event, className = '' }: { event: EventItem; className?: string }) {
  const open = isSubmissionOpen(event);
  if (open === null) return null;
  const date = formatIsoDateLong(event.submissionDeadline);
  return open ? (
    <span className={`inline-flex items-center bg-gold/15 px-3 py-1.5 font-bold uppercase tracking-wider text-slate-900 ${className}`}>
      <Clock aria-hidden="true" className="mr-1.5 h-3.5 w-3.5 shrink-0" /> {event.submissionLabel ?? 'Submission'} deadline: {date}
    </span>
  ) : (
    <span className={`inline-flex items-center bg-slate-100 px-3 py-1.5 font-bold uppercase tracking-wider text-slate-500 ${className}`}>
      <Clock aria-hidden="true" className="mr-1.5 h-3.5 w-3.5 shrink-0" /> Submissions closed {date}
    </span>
  );
}
