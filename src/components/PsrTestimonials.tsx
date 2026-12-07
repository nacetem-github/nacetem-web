import React from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, CheckCircle2, ChevronLeft, ChevronRight, MessageSquarePlus, Quote, Send, Star } from 'lucide-react';
import { assets } from '../assets';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const EXAM_CATEGORIES = [
  "Promotion Examination",
  "Confirmation Examination",
  "COMPRO / General Revision"
] as const;

type Testimonial = {
  id: string;
  name: string;
  initials: string;
  role: string;
  exam: string;
  rating: number;
  quote: string;
  submitted?: boolean;
};

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: "default-adaeze-okonkwo",
    name: "Adaeze Okonkwo",
    initials: "AO",
    role: "Principal Administrative Officer, Federal Ministry of Finance",
    exam: "Promotion Examination",
    rating: 5,
    quote: "Working through the chapter tests on the Public Service Rules every evening made a real difference. By exam day, the questions on discipline and leave felt familiar rather than intimidating."
  },
  {
    id: "default-irantiayo-adegbemi",
    name: "Irantiayo Adegbemi",
    initials: "IA",
    role: "Personal Assistant to the DG/CEO, NACETEM",
    exam: "Promotion Examination",
    rating: 5,
    quote: "With a demanding schedule in the DG/CEO's office, I needed preparation that fit into short breaks. The chapter-by-chapter tests let me revise the Public Service Rules steadily without falling behind on my duties."
  },
  {
    id: "default-rufai-abubakar",
    name: "Dr. Rufai Abubakar",
    initials: "RA",
    role: "Assistant Director, NACETEM",
    exam: "Promotion Examination",
    rating: 5,
    quote: "Even after years in the service, the rules on appointments, discipline and official conduct are easy to take for granted. The practice tests were a disciplined refresher and helped me approach the examination with precision."
  }
];

const STORAGE_KEY = "nacetem-psr-testimonials";
const AUTO_SLIDE_MS = 6000;
const MAX_NAME = 80;
const MAX_ROLE = 140;
const MAX_QUOTE = 600;

const HONORIFICS = new Set(["dr", "mr", "mrs", "ms", "miss", "prof", "engr", "arc", "barr", "alhaji", "alhaja", "chief", "pharm", "hon"]);

const getInitials = (name: string) => {
  const words = name
    .trim()
    .split(/\s+/)
    .map((word) => word.replace(/[^\p{L}'-]/gu, ""))
    .filter(Boolean);
  const meaningful = words.filter((word) => !HONORIFICS.has(word.toLowerCase().replace(/\.$/, "")));
  const parts = meaningful.length > 0 ? meaningful : words;

  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const isTestimonial = (value: unknown): value is Testimonial => {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.initials === "string" &&
    typeof item.role === "string" &&
    typeof item.exam === "string" &&
    typeof item.quote === "string" &&
    typeof item.rating === "number" &&
    item.rating >= 1 &&
    item.rating <= 5
  );
};

const loadSubmitted = (): Testimonial[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isTestimonial).map((item) => ({ ...item, submitted: true })) : [];
  } catch {
    return [];
  }
};

const saveSubmitted = (items: Testimonial[]) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage may be full or disabled; the testimony still shows for this visit.
  }
};

/** Cards visible at once: 1 on mobile, 2 on tablets, 3 on desktop (matches md / lg breakpoints). */
const usePerView = () => {
  const getPerView = () => {
    if (typeof window === "undefined") return 3;
    if (window.matchMedia("(min-width: 1024px)").matches) return 3;
    if (window.matchMedia("(min-width: 768px)").matches) return 2;
    return 1;
  };
  const [perView, setPerView] = React.useState(getPerView);

  React.useEffect(() => {
    const update = () => setPerView(getPerView());
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return perView;
};

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = React.useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
};

const TestimonialCard = ({ item }: { item: Testimonial }) => (
  <figure className="flex flex-col h-full bg-white rounded-xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
    <div className="flex items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-0.5" role="img" aria-label={`Rated ${item.rating} out of 5`}>
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className={`w-4 h-4 ${index < item.rating ? "fill-gold text-gold" : "text-slate-200"}`}
            aria-hidden="true"
          />
        ))}
      </div>
      {item.submitted ? (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold/10 text-gold text-[10px] font-bold uppercase tracking-wider">
          <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
          Candidate Review
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-600 text-[10px] font-bold uppercase tracking-wider">
          <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
          Verified Candidate
        </span>
      )}
    </div>

    <Quote className="w-5 h-5 text-gold/40 mb-2" aria-hidden="true" />
    <blockquote className="flex-1 text-sm text-slate-700 leading-relaxed">
      <p className="whitespace-pre-line break-words">{item.quote}</p>
    </blockquote>

    <figcaption className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-100">
      <div
        className="w-10 h-10 shrink-0 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center font-bold text-sm"
        aria-hidden="true"
      >
        {item.initials}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-bold text-slate-900 break-words">{item.name}</p>
        <p className="text-xs text-slate-600 break-words leading-snug">{item.role}</p>
        <p className="text-[10px] font-bold text-gold uppercase tracking-widest mt-1">{item.exam}</p>
      </div>
    </figcaption>
  </figure>
);

const TestimonialCarousel = ({ items, focusLatestSignal }: { items: Testimonial[]; focusLatestSignal: number }) => {
  const perView = usePerView();
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  const maxIndex = Math.max(0, items.length - perView);
  const positions = maxIndex + 1;

  // Keep the index valid when the viewport (cards per view) changes.
  React.useEffect(() => {
    setIndex((current) => Math.min(current, maxIndex));
  }, [maxIndex]);

  // Slide to the newest testimony right after a submission.
  React.useEffect(() => {
    if (focusLatestSignal > 0) setIndex(maxIndex);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusLatestSignal]);

  React.useEffect(() => {
    if (paused || reducedMotion || positions <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, positions, maxIndex]);

  const goTo = (next: number) => setIndex(Math.max(0, Math.min(next, maxIndex)));
  const prev = () => setIndex((current) => (current <= 0 ? maxIndex : current - 1));
  const next = () => setIndex((current) => (current >= maxIndex ? 0 : current + 1));

  const navButtonClass =
    "w-11 h-11 rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm flex items-center justify-center hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Candidate testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") prev();
        if (event.key === "ArrowRight") next();
      }}
    >
      <div className="overflow-hidden -mx-3 -my-3 py-3">
        <div
          className={`flex ${reducedMotion ? "" : "transition-transform duration-700 ease-in-out"}`}
          style={{ transform: `translateX(-${(index * 100) / perView}%)` }}
        >
          {items.map((item, itemIndex) => {
            const visible = itemIndex >= index && itemIndex < index + perView;
            return (
              <div
                key={item.id}
                className="shrink-0 w-full md:w-1/2 lg:w-1/3 px-3"
                role="group"
                aria-roledescription="slide"
                aria-label={`${itemIndex + 1} of ${items.length}`}
                aria-hidden={!visible}
                inert={!visible ? true : undefined}
              >
                <TestimonialCard item={item} />
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-center gap-6 mt-10">
        <button type="button" onClick={prev} className={navButtonClass} aria-label="Previous testimonials">
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          {Array.from({ length: positions }, (_, dot) => (
            <button
              key={dot}
              type="button"
              onClick={() => goTo(dot)}
              aria-label={`Go to testimonial set ${dot + 1} of ${positions}`}
              aria-current={dot === index ? "true" : undefined}
              className="p-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${dot === index ? "w-6 bg-emerald-600" : "w-2 bg-slate-300 hover:bg-gold"}`}
              />
            </button>
          ))}
        </div>

        <button type="button" onClick={next} className={navButtonClass} aria-label="Next testimonials">
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

type FormErrors = Partial<Record<"name" | "role" | "quote", string>>;

const inputClass = (hasError: boolean) =>
  `w-full h-10 rounded-lg border bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition-colors ${
    hasError ? "border-red-400" : "border-slate-200/80 hover:border-slate-300"
  }`;

const labelClass = "block text-[11px] font-bold text-slate-700 uppercase tracking-widest mb-1.5";

const TestimonyForm = ({ onSubmit }: { onSubmit: (item: Omit<Testimonial, "id" | "initials" | "submitted">) => void }) => {
  const [name, setName] = React.useState("");
  const [role, setRole] = React.useState("");
  const [exam, setExam] = React.useState<string>(EXAM_CATEGORIES[0]);
  const [rating, setRating] = React.useState(5);
  const [hoverRating, setHoverRating] = React.useState(0);
  const [quote, setQuote] = React.useState("");
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [success, setSuccess] = React.useState(false);

  React.useEffect(() => {
    if (!success) return;
    const timer = window.setTimeout(() => setSuccess(false), 5000);
    return () => window.clearTimeout(timer);
  }, [success]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = { name: name.trim(), role: role.trim(), quote: quote.trim() };
    const nextErrors: FormErrors = {};
    if (!trimmed.name) nextErrors.name = "Please enter your full name.";
    if (!trimmed.role) nextErrors.role = "Please enter your position or office.";
    if (!trimmed.quote) nextErrors.quote = "Please share your testimony.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSuccess(false);
      const firstInvalid = (["name", "role", "quote"] as const).find((field) => nextErrors[field]);
      document.getElementById(`testimony-${firstInvalid}`)?.focus();
      return;
    }

    onSubmit({ ...trimmed, exam, rating });
    setName("");
    setRole("");
    setExam(EXAM_CATEGORIES[0]);
    setRating(5);
    setQuote("");
    setSuccess(true);
  };

  const displayRating = hoverRating || rating;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeInUp}
      className="mt-12 bg-white rounded-xl border border-slate-200/80 border-t-[3px] border-t-emerald-600 p-5 sm:p-7 shadow-sm hover:shadow-md transition-all duration-300 max-w-4xl mx-auto"
    >
      <div className="flex items-start gap-3 mb-6">
        <div className="w-9 h-9 shrink-0 bg-gold/10 rounded-lg flex items-center justify-center">
          <MessageSquarePlus className="w-4 h-4 text-gold" aria-hidden="true" />
        </div>
        <div>
          <p className="text-[11px] font-bold text-gold uppercase tracking-widest mb-1">Share Your Experience</p>
          <h4 className="text-xl font-serif text-slate-900">Add Your Testimony</h4>
          <p className="text-sm text-slate-600 mt-1">
            Tell other officers how the PSR Test Portal helped you prepare. Fields marked <span className="text-gold font-bold">*</span> are required.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
        <div>
          <label htmlFor="testimony-name" className={labelClass}>
            Full Name <span className="text-gold">*</span>
          </label>
          <input
            id="testimony-name"
            type="text"
            value={name}
            maxLength={MAX_NAME}
            autoComplete="name"
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g., Chinedu Okafor"
            className={inputClass(Boolean(errors.name))}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "testimony-name-error" : undefined}
          />
          {errors.name && <p id="testimony-name-error" className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="testimony-role" className={labelClass}>
            Position / Office Held <span className="text-gold">*</span>
          </label>
          <input
            id="testimony-role"
            type="text"
            value={role}
            maxLength={MAX_ROLE}
            autoComplete="organization-title"
            onChange={(event) => setRole(event.target.value)}
            placeholder="e.g., Senior Administrative Officer, Federal Ministry of Works"
            className={inputClass(Boolean(errors.role))}
            aria-invalid={Boolean(errors.role)}
            aria-describedby={errors.role ? "testimony-role-error" : undefined}
          />
          {errors.role && <p id="testimony-role-error" className="mt-1.5 text-xs text-red-600">{errors.role}</p>}
        </div>

        <div>
          <label htmlFor="testimony-exam" className={labelClass}>Examination Category</label>
          <select
            id="testimony-exam"
            value={exam}
            onChange={(event) => setExam(event.target.value)}
            className={`${inputClass(false)} uppercase text-xs font-bold tracking-wide`}
          >
            {EXAM_CATEGORIES.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className={labelClass}>Star Rating</legend>
          <div className="flex items-center gap-0.5 h-10" onMouseLeave={() => setHoverRating(0)}>
            {Array.from({ length: 5 }, (_, starIndex) => {
              const value = starIndex + 1;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRating(value)}
                  onMouseEnter={() => setHoverRating(value)}
                  aria-label={`${value} star${value > 1 ? "s" : ""}`}
                  aria-pressed={rating === value}
                  className="p-1 rounded-md transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/30"
                >
                  <Star
                    className={`w-6 h-6 transition-colors ${value <= displayRating ? "fill-gold text-gold" : "text-slate-300"}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
            <span className="ml-3 text-sm font-bold text-slate-600" aria-live="polite">{rating} / 5</span>
          </div>
        </fieldset>

        <div className="md:col-span-2">
          <label htmlFor="testimony-quote" className={labelClass}>
            Your Testimony / Review <span className="text-gold">*</span>
          </label>
          <textarea
            id="testimony-quote"
            value={quote}
            maxLength={MAX_QUOTE}
            rows={4}
            onChange={(event) => setQuote(event.target.value)}
            placeholder="How did the PSR Test Portal help you prepare for your examination?"
            className={`${inputClass(Boolean(errors.quote))} !h-auto py-2.5 leading-relaxed resize-y`}
            aria-invalid={Boolean(errors.quote)}
            aria-describedby={`testimony-quote-count${errors.quote ? " testimony-quote-error" : ""}`}
          />
          <div className="mt-1.5 flex items-start justify-between gap-4 text-xs">
            <span>{errors.quote && <span id="testimony-quote-error" className="text-red-600">{errors.quote}</span>}</span>
            <span id="testimony-quote-count" className="text-slate-500 shrink-0">{quote.length}/{MAX_QUOTE}</span>
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
          <button
            type="submit"
            className="inline-flex items-center justify-center h-10 px-6 bg-emerald-600 text-white font-bold text-xs tracking-widest uppercase shadow-sm hover:bg-slate-900 hover:shadow-md transition-all rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40 focus-visible:ring-offset-2"
          >
            Submit Testimony <Send className="w-4 h-4 ml-2" aria-hidden="true" />
          </button>
          <div aria-live="polite" role="status">
            {success && (
              <p className="inline-flex items-center gap-2 text-sm font-bold text-emerald-600">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                Thank you! Your testimony has been published.
              </p>
            )}
          </div>
        </div>
      </form>
    </motion.div>
  );
};

const FeaturedTestimonial = () => (
  <motion.figure
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeInUp}
    className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#00210f] via-emerald-800 to-slate-900 text-white shadow-lg mb-8"
  >
    <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />

    <div className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-6 lg:gap-10 p-5 sm:p-8 lg:p-10">
      <div className="w-full max-w-xs sm:max-w-sm lg:max-w-none mx-auto lg:mx-0">
        <div className="relative h-full aspect-[4/5] lg:aspect-auto lg:min-h-[420px] rounded-xl overflow-hidden border-2 border-gold/80 shadow-xl">
          <img
            src={assets.psrAkandeImage}
            alt="Akande Oyebola Bejide, Deputy Director, Ministry of Finance"
            width={859}
            height={1280}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        </div>
      </div>

      <div className="flex flex-col justify-center">
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold text-slate-900 text-[11px] font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" aria-hidden="true" />
            1st Overall in the Federation
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-white/25 bg-white/10 text-white text-[11px] font-bold uppercase tracking-wider">
            Promotion Examination
          </span>
        </div>

        <Quote className="w-8 h-8 text-gold/70 mb-3" aria-hidden="true" />
        <blockquote className="text-lg sm:text-xl lg:text-2xl font-serif leading-relaxed text-white/95">
          <p>
            Practicing consistently with the PSR Test Portal sharpened my recall of the Public Service Rules and turned complex scenarios into second nature. It played a major role in helping me finish 1st in the entire federation.
          </p>
        </blockquote>

        <figcaption className="flex items-stretch gap-4 mt-8 pt-6 border-t border-white/15">
          <span className="w-1 rounded-full bg-gold" aria-hidden="true" />
          <div>
            <p className="text-lg font-bold text-white">Akande Oyebola Bejide</p>
            <p className="text-sm font-bold text-gold uppercase tracking-widest mt-1">Deputy Director (Grade Level 16), Ministry of Finance</p>
          </div>
        </figcaption>
      </div>
    </div>
  </motion.figure>
);

export default function PsrTestimonials() {
  const [submitted, setSubmitted] = React.useState<Testimonial[]>(loadSubmitted);
  const [focusLatestSignal, setFocusLatestSignal] = React.useState(0);
  const all = React.useMemo(() => [...DEFAULT_TESTIMONIALS, ...submitted], [submitted]);
  const useCarousel = all.length > 3;

  const handleSubmit = (entry: Omit<Testimonial, "id" | "initials" | "submitted">) => {
    const newItem: Testimonial = {
      ...entry,
      id: `submitted-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      initials: getInitials(entry.name),
      submitted: true
    };
    setSubmitted((current) => {
      const next = [...current, newItem];
      saveSubmitted(next);
      return next;
    });
    setFocusLatestSignal((current) => current + 1);
  };

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-xs font-bold text-gold uppercase tracking-widest mb-4">Candidate Experiences</h2>
          <h3 className="text-3xl sm:text-4xl font-serif text-slate-900">What Civil Servants Say</h3>
          <p className="text-slate-600 mt-4 font-light">
            Hear from officers and staff across ministries, departments, and agencies who prepared for their promotion examinations using the PSR Test Portal.
          </p>
          <span className="inline-flex mt-5 px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-bold uppercase tracking-wider">
            Testimonials
          </span>
        </div>

        <FeaturedTestimonial />

        {useCarousel ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <TestimonialCarousel items={all} focusLatestSignal={focusLatestSignal} />
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {all.map((item) => (
              <motion.div key={item.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                <TestimonialCard item={item} />
              </motion.div>
            ))}
          </div>
        )}

        <TestimonyForm onSubmit={handleSubmit} />
      </div>
    </section>
  );
}
