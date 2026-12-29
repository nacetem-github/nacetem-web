import { BookOpen, Download, ArrowUpRight } from 'lucide-react';
import type { ResearchFeature } from '../data/cyphercrescentFeature';

const evidenceReport = '/uploads/publications/technical-reports/cyphercrescent-final-report-2026.pdf';
const sourceClass = 'mt-4 inline-flex min-h-11 items-center text-sm text-emerald-800 underline underline-offset-4';

export default function ResearchNewsFeature({ feature, reportUrl }: { feature: ResearchFeature; reportUrl?: string }) {
  return <>
    <aside aria-labelledby="assessment-overview" className="my-10 rounded-xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8">
      <h2 id="assessment-overview" className="font-serif text-2xl text-slate-900">Assessment at a glance</h2>
      <dl className="mt-6 grid gap-6 sm:grid-cols-2">{feature.overview.map((item) => <div key={item.label}>
        <dt className="text-sm font-bold text-emerald-800">{item.label}</dt>
        <dd className="mt-2 text-base leading-7 text-slate-700">{item.text}</dd>
      </div>)}</dl>
    </aside>
    <nav aria-label="In this feature" className="mb-12 border-y border-slate-200 py-6">
      <p className="mb-3 text-sm font-bold text-slate-900">In this feature</p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">{feature.sections.map((section) => <li key={section.id}><a href={`#${section.id}`} className="inline-flex min-h-11 items-center text-emerald-800 underline decoration-emerald-200 underline-offset-4 hover:decoration-emerald-700">{section.heading}</a></li>)}</ul>
    </nav>
    <section aria-labelledby="selected-findings" className="mb-12">
      <h2 id="selected-findings" className="font-serif text-2xl sm:text-3xl text-slate-900">Selected findings</h2>
      <p className="mt-3 text-base leading-7 text-slate-600">Results from participating users, with the response base shown for each finding.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">{feature.findings.map((finding) => <div key={finding.label} className="rounded-xl border border-slate-200 border-t-4 border-t-emerald-700 bg-white p-5">
        <p className="font-serif text-3xl text-emerald-800">{finding.value}</p>
        <h3 className="mt-3 text-base font-bold leading-6 text-slate-900">{finding.label}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">{finding.context}</p>
        <a href={`${evidenceReport}#page=${finding.page}`} target="_blank" rel="noopener noreferrer" className={sourceClass}>View evidence<ArrowUpRight aria-hidden="true" className="ml-1 h-4 w-4" /></a>
      </div>)}</div>
    </section>
    <div className="space-y-12">{feature.sections.map((section) => <section key={section.id} id={section.id} className="scroll-mt-32">
      <h2 className="mb-5 font-serif text-2xl sm:text-3xl leading-snug text-slate-900">{section.heading}</h2>
      <div className="space-y-5 text-base leading-8 text-slate-700">{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      <a href={`${evidenceReport}#page=${section.page}`} target="_blank" rel="noopener noreferrer" className={sourceClass}>{section.source}<ArrowUpRight aria-hidden="true" className="ml-1 h-4 w-4 shrink-0" /></a>
    </section>)}</div>
    <aside aria-labelledby="research-disclosure" className="my-12 border-l-4 border-gold bg-slate-50 p-6">
      <h2 id="research-disclosure" className="text-base font-bold text-slate-900">Funding and research independence</h2>
      <p className="mt-3 text-sm leading-7 text-slate-600">{feature.disclosure}</p>
      <a href={`${evidenceReport}#page=5`} target="_blank" rel="noopener noreferrer" className={sourceClass}>Read the report’s independence statement<ArrowUpRight aria-hidden="true" className="ml-1 h-4 w-4" /></a>
    </aside>
    {reportUrl && <section aria-labelledby="full-assessment" className="rounded-xl bg-slate-900 p-6 sm:p-8 text-white">
      <p className="text-xs font-bold uppercase tracking-widest text-gold">Explore the evidence</p>
      <h2 id="full-assessment" className="mt-3 font-serif text-2xl sm:text-3xl">Read the full assessment</h2>
      <p className="mt-4 leading-7 text-slate-200">{feature.reportTitle}</p>
      <p className="mt-3 text-sm leading-6 text-slate-300">NACETEM · November 2026 · Original report: 45 pages · PDF</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href={reportUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-bold text-slate-900 hover:bg-white"><BookOpen aria-hidden="true" className="h-4 w-4" />Read full report</a>
        <a href={reportUrl} download className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-slate-400 px-5 py-3 text-sm font-bold hover:bg-slate-800"><Download aria-hidden="true" className="h-4 w-4" />Download report</a>
        <a href={feature.infographicUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 px-2 py-3 text-sm font-semibold text-gold underline underline-offset-4">View infographic (PDF)<ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>
      </div>
    </section>}
  </>;
}
