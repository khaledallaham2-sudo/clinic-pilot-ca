import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, CheckCircle2, Send, Sparkles } from "lucide-react";
import heroDashboard from "@/assets/hero-dashboard.jpg";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CinematicIntro } from "@/components/CinematicIntro";

/* --------------------------------------------------------------------------
   Founder-editable constants.
   TODO(founder): point BOOKING_URL at your real calendar page (Cal.com,
   Calendly, etc.) and trim INTEGRATIONS to the systems you actually connect.
-------------------------------------------------------------------------- */
const BOOKING_URL = "https://cal.com/clinicpilot/demo";
const INTEGRATIONS = ["Jane", "Dentrix", "ClearDent", "Open Dental", "Tracker"];

const FAQS = [
  {
    q: "Will this work with our existing phone system?",
    a: "Almost certainly. ClinicPilot integrates with most phone systems and calendars used by Canadian dental clinics. On the demo call we'll confirm yours is supported before you pay anything.",
  },
  {
    q: "Do patients know they're talking to AI?",
    a: "Yes. The assistant introduces itself as the clinic's automated receptionist. It's friendly, not deceptive — and it hands off to a real person the moment a patient wants one.",
  },
  {
    q: "Is it PIPEDA compliant?",
    a: "Yes. Patient data is handled according to PIPEDA, stays in Canada, and is never sold or used for anything other than your clinic's own communication.",
  },
  {
    q: "What happens if a patient texts about an emergency?",
    a: "The assistant recognizes urgent messages and immediately alerts your team with the patient's message and phone number. It never handles emergencies on its own.",
  },
  {
    q: "Can we customize the messages?",
    a: "Every script is written with you, in your clinic's voice, and you approve it before launch. Nothing ships canned — we rewrite until it sounds like your front desk.",
  },
  {
    q: "What's the commitment?",
    a: "None. Month to month, cancel anytime. There's a one-time $499 CAD setup fee that covers onboarding, customization, and integration.",
  },
  {
    q: "How fast can we go live?",
    a: "Usually within 24 hours of us getting access to your systems. Most clinics go live the same week they book the demo.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ClinicPilot — AI Automation for Dental Practices" },
      {
        name: "description",
        content:
          "Turn missed calls into booked appointments. ClinicPilot automates patient engagement, reviews, and recalls for modern dental clinics — 24/7.",
      },
      { property: "og:title", content: "ClinicPilot — AI Automation for Dental Practices" },
      {
        property: "og:description",
        content:
          "AI-powered automation that grows your dental practice on autopilot — 24/7 patient engagement, fewer no-shows, more 5-star reviews.",
      },
      { property: "og:type", content: "website" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Landing,
});

function ToothLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <defs>
        <linearGradient id="tooth-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
      <path
        d="M8 2.5C5.5 2.5 3.5 4.4 3.5 7c0 1.8.5 3.1 1.2 4.7.6 1.3.9 2.1 1.1 3.6.3 1.9.6 3.8 1.2 5.2.4.9 1 1.5 1.7 1.5.9 0 1.3-1 1.7-2.5.4-1.5.7-3.5 1.6-3.5s1.2 2 1.6 3.5c.4 1.5.8 2.5 1.7 2.5.7 0 1.3-.6 1.7-1.5.6-1.4.9-3.3 1.2-5.2.2-1.5.5-2.3 1.1-3.6.7-1.6 1.2-2.9 1.2-4.7 0-2.6-2-4.5-4.5-4.5-1.5 0-2.6.6-4 .6s-2.5-.6-4-.6Z"
        fill="url(#tooth-g)"
      />
    </svg>
  );
}

/** Serif italic accent used instead of gradient text in section headings. */
function Accent({ children }: { children: React.ReactNode }) {
  return <em className="accent-serif">{children}</em>;
}

function SectionHeading({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
}) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-5 text-[2rem] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-[2.9rem]">
        {title}
      </h2>
      {lead && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {lead}
        </p>
      )}
    </div>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2">
          <ToothLogo />
          <span className="text-lg font-bold tracking-tight text-foreground">ClinicPilot</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {[
            ["How it works", "#how"],
            ["Features", "#features"],
            ["Pricing", "#pricing"],
            ["FAQ", "#faq"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </nav>
        <Button asChild className="bg-brand text-white shadow-soft hover:bg-brand/90">
          <a href="#contact">Book a Demo</a>
        </Button>
      </div>
    </header>
  );
}

/* --------------------------------------------------------------------------
   Hero — kept exactly as the founder liked it.
-------------------------------------------------------------------------- */

function Hero() {
  return (
    <section id="sales" className="relative overflow-hidden bg-gradient-hero scroll-mt-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-28">
        <div className="flex flex-col justify-center animate-fade-up">
          <span className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-white/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-[color:var(--brand)]" />
            AI automation for dental practices
          </span>
          <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Turn Missed Calls Into <span className="text-gradient-brand">Booked Appointments</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            AI-powered automation that grows your dental practice on autopilot — 24/7 patient
            engagement, fewer no-shows, more 5-star reviews.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="bg-gradient-brand text-white shadow-soft hover:opacity-95"
            >
              <a href="#contact">Book a Demo</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-border">
              <a href="#how">See How It Works</a>
            </Button>
          </div>
          <div className="mt-8 flex items-center gap-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[color:var(--teal)]" /> PIPEDA-compliant
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[color:var(--teal)]" /> 24-hour setup
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[color:var(--teal)]" /> Cancel anytime
            </div>
          </div>
        </div>
        <div className="relative flex items-center justify-center animate-fade-in">
          <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-brand opacity-20 blur-3xl" />
          <img
            src={heroDashboard}
            alt="ClinicPilot dashboard preview"
            width={1280}
            height={960}
            className="rounded-2xl shadow-glow ring-1 ring-border animate-float"
          />
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Trust strip — one quiet line instead of pill badges.
-------------------------------------------------------------------------- */

function TrustStrip() {
  const items = [
    "Works with any phone system",
    "SMS-first",
    "Live in 24 hours",
    "No contracts",
    "Cancel anytime",
  ];
  return (
    <section className="border-y border-border/60 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 py-7 sm:px-6 lg:px-8">
        {items.map((item, i) => (
          <span
            key={item}
            className="flex items-center gap-x-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground"
          >
            {i > 0 && <span className="trust-dot" aria-hidden="true" />}
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Stats — editorial figures with hairline dividers, no cards.
-------------------------------------------------------------------------- */

function Stats() {
  const stats = [
    {
      stat: "30%",
      label: "of calls to dental offices go unanswered",
      detail: "Mostly during patient hours — exactly when the front desk is busiest.",
      solve: "ClinicPilot texts back every one of them, in seconds.",
    },
    {
      stat: "85%",
      label: "of patients prefer texting over calling",
      detail: "Phone calls interrupt. Texts get read.",
      solve: "We meet your patients where they already are.",
    },
    {
      stat: "24/7",
      label: "evenings, weekends and holidays",
      detail: "Dental emergencies don't keep office hours.",
      solve: "Your practice replies instantly, around the clock.",
    },
  ];
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The missed-call problem"
          title={
            <>
              Every missed call has <Accent>a price.</Accent>
            </>
          }
          lead="The patient who hangs up doesn't leave a voicemail — they call the clinic down the street."
        />
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {stats.map((s) => (
            <div key={s.stat} className="md:border-l md:border-border md:pl-8 md:first:border-l-0 md:first:pl-0">
              <div className="font-display text-6xl leading-none text-ink sm:text-7xl">{s.stat}</div>
              <p className="mt-5 text-sm font-semibold text-foreground">{s.label}</p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {s.detail}
              </p>
              <p className="mt-4 flex items-start gap-2 text-sm font-medium text-brand">
                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0" />
                {s.solve}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-xs text-muted-foreground">
          Figures from published industry research. In your demo, we'll pull your own missed-call
          numbers instead.
        </p>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   ROI calculator — interactive, client-side only.
-------------------------------------------------------------------------- */

function Calculator() {
  const [calls, setCalls] = useState(8);
  const [value, setValue] = useState(900);
  const lostYear = Math.round(calls * 52 * value * 0.7);
  const proCost = 399 * 12;
  const kept = Math.max(lostYear - proCost, 0);
  const keptPct = lostYear > 0 ? Math.max((kept / lostYear) * 100, 0) : 0;
  const fmt = (n: number) => n.toLocaleString("en-CA");

  return (
    <section className="pb-24 sm:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Do the math"
          title={
            <>
              What missed calls <Accent>cost you</Accent>
            </>
          }
          lead="Drag the sliders to match your practice. In your demo, we'll pull the same number from your own records."
        />
        <div className="mt-14 grid gap-10 rounded-3xl border border-border bg-card p-8 shadow-card sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="space-y-9">
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="missed-calls" className="text-sm font-semibold text-ink">
                  Missed calls per week
                </label>
                <span className="text-sm font-bold tabular-nums text-brand">{calls}</span>
              </div>
              <Slider
                id="missed-calls"
                className="mt-4"
                value={[calls]}
                onValueChange={(v) => setCalls(v[0])}
                min={0}
                max={50}
                step={1}
                aria-label="Missed calls per week"
              />
            </div>
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="patient-value" className="text-sm font-semibold text-ink">
                  Average value of a patient visit
                </label>
                <span className="text-sm font-bold tabular-nums text-brand">${value}</span>
              </div>
              <Slider
                id="patient-value"
                className="mt-4"
                value={[value]}
                onValueChange={(v) => setValue(v[0])}
                min={100}
                max={3000}
                step={50}
                aria-label="Average value of a patient visit"
              />
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Assumes ~70% of missed calls end up booking elsewhere — the industry-typical figure.
              Adjust the sliders and the math follows.
            </p>
          </div>
          <div className="flex flex-col justify-center border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Walking out the door every year
            </p>
            <p className="mt-2 font-display text-6xl leading-none text-ink sm:text-7xl">
              ≈ ${fmt(lostYear)}
            </p>
            <div className="mt-7 flex h-2.5 overflow-hidden rounded-full bg-border">
              <div
                className="h-full rounded-l-full bg-brand transition-all duration-300"
                style={{ width: `${keptPct}%` }}
              />
            </div>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-xs">
              <span className="font-medium text-brand">
                You'd keep ≈ ${fmt(kept)} with ClinicPilot Pro
              </span>
              <span className="text-muted-foreground">Pro costs ${fmt(proCost)}/yr</span>
            </div>
            <p className="mt-7 text-xs leading-relaxed text-muted-foreground">
              Rough estimate for illustration. We'll model your real missed-call data — and show
              you the recoverable cases — in the demo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Features — numbered index list + a live "try the receptionist" chat.
-------------------------------------------------------------------------- */

const FEATURES = [
  {
    title: "Missed-call auto-reply",
    desc: "A patient calls after hours, hears it ring, hangs up. Seconds later they get a text from your number — hours, a booking link, and a promise someone will follow up.",
  },
  {
    title: "Appointment reminders",
    desc: "Confirmations and reminders before every visit. One tap to confirm, one tap to reschedule — your no-show list shrinks instead of your front desk's patience.",
  },
  {
    title: "AI FAQ chatbot",
    desc: "Hours, pricing, insurance, directions — answered in seconds, in plain language. If a message sounds urgent, your team is alerted immediately.",
  },
  {
    title: "Review requests",
    desc: "A thank-you text after each visit, then a one-tap link to leave a Google review. Happy patients become your best advertising.",
  },
  {
    title: "Patient recall",
    desc: "Haven't seen a patient in six months? They get a friendly rebooking nudge. Quiet revenue walks back in the door.",
  },
];

type ChatMsg = { from: "in" | "out"; text: string };

const STARTER_CHAT: ChatMsg[] = [
  { from: "in", text: "Hi! Do you do teeth whitening?" },
  {
    from: "out",
    text: "Hi Maya! We do 😊 Whitening starts at $299. Want me to check next week's openings?",
  },
  { from: "in", text: "Yes please — after 5 pm if possible" },
  {
    from: "out",
    text: "You're booked: Tuesday, 5:40 pm with Dr. Chen. Reply C to confirm or R to reschedule.",
  },
  { from: "in", text: "C" },
  { from: "out", text: "Confirmed ✅ See you Tuesday, Maya! — BrightSmile" },
];

function replyFor(text: string): string {
  const t = text.toLowerCase();
  if (/(whiten|bleach|brighten|white teeth)/.test(t)) {
    return "We do 😊 Whitening starts at $299 and takes about an hour. Want me to check next week's openings for you?";
  }
  if (/(hour|open|close|saturday|sunday|when)/.test(t)) {
    return "We're open Mon–Thu 8–6, Fri 8–3, and Saturdays by appointment. And I answer texts 24/7.";
  }
  if (/(emergency|pain|hurt|ache|broke|swollen)/.test(t)) {
    return "That sounds urgent — I've flagged it for your team and they'll call you right away. If you need immediate care, please call your dentist or 911.";
  }
  if (/(price|cost|insurance|cover|fee|how much)/.test(t)) {
    return "Most insurance is accepted and we bill directly. Cleanings start at $129, whitening at $299. I can send a full fee guide if you'd like.";
  }
  if (/(book|appointment|schedule|visit|reserve)/.test(t)) {
    return "Happy to! Reply with a day and time that works for you and I'll check the schedule.";
  }
  return "Great question! In the real ClinicPilot, I'd already have that handled — and your front desk can answer anything I can't. 😊";
}

function ReceptionistDemo() {
  const [messages, setMessages] = useState<ChatMsg[]>(STARTER_CHAT);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [messages, typing]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { from: "in", text }]);
    setInput("");
    setTyping(true);
    timerRef.current = window.setTimeout(() => {
      setMessages((m) => [...m, { from: "out", text: replyFor(text) }]);
      setTyping(false);
    }, 900);
  };

  const chips = ["Do you do whitening?", "What are your hours?", "I'm in pain"];

  return (
    <figure className="mx-auto w-full max-w-sm">
      <figcaption className="sr-only">
        Interactive demo of an automated patient conversation with a dental clinic
      </figcaption>
      <div className="chat-mock__phone">
        <div className="chat-mock__screen">
          <div className="chat-mock__header">
            <div className="chat-mock__avatar" aria-hidden="true">
              B
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">BrightSmile Dental</p>
              <p className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                <span className="chat-mock__online" aria-hidden="true" /> Replies instantly
              </p>
            </div>
          </div>
          <div className="chat-mock__body" ref={bodyRef}>
            <p className="chat-mock__date">Today · 7:42 PM</p>
            {messages.map((m, i) => (
              <div key={i} className={`chat-mock__msg chat-mock__msg--${m.from}`}>
                {m.text}
              </div>
            ))}
            {typing && (
              <div className="chat-mock__typing" aria-label="ClinicPilot is typing">
                <i />
                <i />
                <i />
              </div>
            )}
          </div>
          <div className="chat-mock__chips">
            {chips.map((chip) => (
              <button
                key={chip}
                type="button"
                className="chat-mock__chip"
                onClick={() => send(chip)}
              >
                {chip}
              </button>
            ))}
          </div>
          <form
            className="chat-mock__inputrow"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              className="chat-mock__field"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Try it — ask anything…"
              aria-label="Message the demo receptionist"
              maxLength={140}
            />
            <button
              type="submit"
              className="chat-mock__send"
              aria-label="Send message"
              disabled={typing}
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>
      <div className="mt-6 text-center">
        <p className="text-sm font-semibold text-ink">Try it — this is the product.</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Live demo with scripted replies, no real patient data. Every script is written with you
          before launch.
        </p>
      </div>
    </figure>
  );
}

function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-sky-soft/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What it does"
          title={
            <>
              Your front desk, <Accent>on call</Accent> 24/7
            </>
          }
          lead="Five automations, one phone number. Each one works quietly in the background while your team does what they do best."
        />
        <div className="mt-16 grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
          <ul>
            {FEATURES.map((f, i) => (
              <li
                key={f.title}
                className="group border-t border-border py-7 last:border-b first:border-t-0 first:pt-0 lg:py-8"
              >
                <div className="flex items-start gap-5 sm:gap-8">
                  <span className="mt-0.5 w-6 shrink-0 text-xs font-bold tabular-nums text-muted-foreground">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-ink">{f.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                      {f.desc}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="ml-auto mt-1 h-4 w-4 shrink-0 text-brand opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </div>
              </li>
            ))}
          </ul>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <ReceptionistDemo />
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   How it works — a three-step timeline, not three cards.
-------------------------------------------------------------------------- */

function HowItWorks() {
  const steps = [
    {
      n: "01",
      when: "Day 0",
      title: "Book a 15-minute demo",
      desc: "We look at your phone system, calendar, and biggest leak — usually missed calls. You'll see exactly how ClinicPilot would run at your clinic.",
    },
    {
      n: "02",
      when: "Day 1",
      title: "We connect & customize",
      desc: "Phone system, calendar, and every script — written in your voice, approved by you. Most practices approve the first draft.",
    },
    {
      n: "03",
      when: "Day 2",
      title: "Go live",
      desc: "Flip the switch and watch the first missed call get answered. We monitor the first weeks alongside you.",
    },
  ];
  return (
    <section id="how" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading
            eyebrow="How it works"
            title={
              <>
                From first call to live in <Accent>24 hours.</Accent>
              </>
            }
            lead="No six-week onboarding project. You book a demo, we do the setup, your patients never notice the difference — except that someone always answers."
          />
          <div className="grid gap-10 sm:grid-cols-3 lg:gap-6">
            {steps.map((s) => (
              <div key={s.n} className="border-t-2 border-ink pt-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
                    {s.when}
                  </span>
                  <span className="text-xs font-bold tabular-nums text-muted-foreground">{s.n}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-ink">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Integrations — quiet serif strip. TODO(founder): edit INTEGRATIONS list.
-------------------------------------------------------------------------- */

function Integrations() {
  return (
    <div className="border-b border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
          Plays well with the tools you already use
        </p>
        <div className="mt-7 flex flex-wrap items-baseline justify-center gap-x-12 gap-y-4">
          {INTEGRATIONS.map((name) => (
            <span key={name} className="font-display text-2xl text-ink/70 sm:text-3xl">
              {name}
            </span>
          ))}
        </div>
        <p className="mt-7 text-center text-xs text-muted-foreground">
          Connections vary by system — we'll confirm yours on the demo.
        </p>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Comparison — ClinicPilot vs. hiring vs. answering service.
-------------------------------------------------------------------------- */

function Comparison() {
  const rows: {
    label: string;
    clinic: { yes: boolean; text: string };
    hire: { yes: boolean; text: string };
    service: { yes: boolean; text: string };
  }[] = [
    {
      label: "Responds to every missed call",
      clinic: { yes: true, text: "In seconds" },
      hire: { yes: false, text: "Voicemail" },
      service: { yes: false, text: "Sometimes — next day" },
    },
    {
      label: "Books appointments directly",
      clinic: { yes: true, text: "Into your calendar" },
      hire: { yes: true, text: "During office hours" },
      service: { yes: false, text: "Call-back only" },
    },
    {
      label: "Available 24/7",
      clinic: { yes: true, text: "Including holidays" },
      hire: { yes: false, text: "No" },
      service: { yes: true, text: "Answering only" },
    },
    {
      label: "Reminders & recall",
      clinic: { yes: true, text: "Automatic" },
      hire: { yes: false, text: "Manual" },
      service: { yes: false, text: "No" },
    },
    {
      label: "Collects Google reviews",
      clinic: { yes: true, text: "After every visit" },
      hire: { yes: false, text: "Manual" },
      service: { yes: false, text: "No" },
    },
    {
      label: "Setup",
      clinic: { yes: true, text: "24 hours" },
      hire: { yes: false, text: "Weeks to hire & train" },
      service: { yes: false, text: "Days to weeks" },
    },
    {
      label: "Monthly cost",
      clinic: { yes: true, text: "$199 – $399" },
      hire: { yes: false, text: "$3,500+ (salary)" },
      service: { yes: false, text: "$250 – $800 + per-call" },
    },
  ];

  const Cell = ({
    yes,
    text,
    highlight = false,
  }: {
    yes: boolean;
    text: string;
    highlight?: boolean;
  }) => (
    <span className={`flex items-start gap-2 text-sm ${highlight ? "font-medium text-ink" : "text-muted-foreground"}`}>
      {yes ? (
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
      ) : (
        <span className="mt-0.5 inline-block h-4 w-4 shrink-0 text-center text-xs leading-4 text-muted-foreground/60">
          —
        </span>
      )}
      {text}
    </span>
  );

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Your options"
          title={
            <>
              Why clinics don't just <Accent>hire someone</Accent>
            </>
          }
          lead="A receptionist can't be everywhere. An answering service can't book. ClinicPilot does both — for less than either."
        />
        <div className="mt-14 overflow-x-auto rounded-3xl border border-border bg-card shadow-card">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                <th className="px-6 py-5 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  &nbsp;
                </th>
                <th className="bg-sky-soft/60 px-6 py-5">
                  <span className="flex items-center gap-2 text-sm font-bold text-ink">
                    <ToothLogo className="h-5 w-5" /> ClinicPilot
                  </span>
                  <span className="mt-1 block text-xs font-medium text-muted-foreground">
                    from $199/mo
                  </span>
                </th>
                <th className="px-6 py-5 text-sm font-semibold text-ink">Extra hire</th>
                <th className="px-6 py-5 text-sm font-semibold text-ink">Answering service</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="compare-row border-b border-border last:border-b-0">
                  <td className="px-6 py-4 text-sm font-medium text-ink">{r.label}</td>
                  <td className="bg-sky-soft/60 px-6 py-4">
                    <Cell yes={r.clinic.yes} text={r.clinic.text} highlight />
                  </td>
                  <td className="px-6 py-4">
                    <Cell yes={r.hire.yes} text={r.hire.text} />
                  </td>
                  <td className="px-6 py-4">
                    <Cell yes={r.service.yes} text={r.service.text} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          Costs are industry-typical and vary by region — for illustration, not a quote.
        </p>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Pricing — two honest plans, no gradient "Most Popular" pill.
-------------------------------------------------------------------------- */

function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$199",
      blurb: "For clinics that want missed calls and reviews handled.",
      features: [
        "Missed-call auto-reply",
        "Review requests after every visit",
        "Works with your existing phone system",
        "Email support",
      ],
      featured: false,
      cta: "Start with Starter",
    },
    {
      name: "Pro",
      price: "$399",
      blurb: "For clinics that want the whole front desk automated.",
      features: [
        "Everything in Starter",
        "AI FAQ chatbot with emergency alerts",
        "Appointment reminders",
        "Patient recall",
        "Priority support",
        "Monthly performance report",
      ],
      featured: true,
      cta: "Book a Demo",
    },
  ];
  return (
    <section id="pricing" className="scroll-mt-20 bg-sky-soft/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Two plans. One recovered no-show <Accent>pays for it.</Accent>
            </>
          }
          lead="Month to month, no contracts. Prices in Canadian dollars."
        />
        <div className="mx-auto mt-16 grid max-w-4xl gap-6 md:grid-cols-2">
          {plans.map((p) => (
            <div
              key={p.name}
              className={
                "relative flex flex-col rounded-3xl border bg-card p-8 shadow-card sm:p-10 " +
                (p.featured ? "border-ink/70 md:-translate-y-2" : "border-border")
              }
            >
              {p.featured && (
                <span className="absolute -top-3.5 left-8 rounded-full bg-ink px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                  Most clinics choose this
                </span>
              )}
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
                {p.name}
              </h3>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-5xl font-extrabold tracking-tight text-ink">{p.price}</span>
                <span className="text-sm text-muted-foreground">CAD / month</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{p.blurb}</p>
              <ul className="mt-8 space-y-3.5 border-t border-border pt-7">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className={"mt-9 w-full " + (p.featured ? "bg-brand text-white hover:bg-brand/90" : "")}
                variant={p.featured ? "default" : "outline"}
              >
                <a href="#contact">{p.cta}</a>
              </Button>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-4xl text-center text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">One-time setup: $499 CAD.</span>{" "}
          Onboarding, customization, and integration with your existing systems — included. Cancel
          anytime, no questions asked.
        </p>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Testimonials — one featured quote plus two smaller ones. Placeholders,
   clearly labelled, for the founder to replace with real clinics.
   TODO(founder): swap these quotes/names for real clinics when they onboard.
-------------------------------------------------------------------------- */

function Testimonials() {
  const featured = {
    quote:
      "We stopped missing evening calls the day it went live. Two new patients had booked before we opened the next morning.",
    name: "Dr. R. S.",
    role: "Owner, dental clinic — Ontario",
  };
  const others = [
    {
      quote:
        "The review requests alone paid for it. Our Google rating went from 4.2 to 4.8 in three months — without asking a single patient.",
      name: "Dr. M. K.",
      role: "Owner, dental clinic — British Columbia",
    },
    {
      quote:
        "Setup took one afternoon, and the scripts sound like my front desk wrote them — because they did.",
      name: "Dr. T. B.",
      role: "Owner, dental clinic — Alberta",
    },
  ];
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="From the clinics"
            title={
              <>
                Owners stop <Accent>thinking</Accent> about missed calls.
              </>
            }
          />
          <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
            Sample quotes shown for illustration — we'll replace these with your real clinics as
            they come onboard.
          </p>
        </div>
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          <figure className="rounded-3xl border border-border bg-card p-8 shadow-card sm:p-10 lg:col-span-2">
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            <blockquote className="mt-1 font-display text-2xl leading-snug text-ink sm:text-[1.75rem]">
              {featured.quote}
            </blockquote>
            <figcaption className="mt-8 border-t border-border pt-5 text-sm">
              <span className="font-semibold text-foreground">{featured.name}</span>
              <span className="text-muted-foreground"> · {featured.role}</span>
            </figcaption>
          </figure>
          <div className="grid gap-6">
            {others.map((t) => (
              <figure
                key={t.name}
                className="rounded-3xl border border-border bg-card p-7 shadow-card"
              >
                <blockquote className="text-[15px] leading-relaxed text-foreground">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-border pt-4 text-sm">
                  <span className="font-semibold text-foreground">{t.name}</span>
                  <span className="text-muted-foreground"> · {t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Founder note — a short personal letter instead of a marketing blurb.
   TODO(founder): add your name, photo or signature when ready.
-------------------------------------------------------------------------- */

function FounderNote() {
  return (
    <section className="bg-sky-soft/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">A note from the founder</p>
          <div className="mt-8 border-l-2 border-brand pl-6 sm:pl-10">
            <p className="font-display text-2xl leading-snug text-ink sm:text-[1.85rem]">
              I kept watching the same thing happen: a clinic misses a call at 7&nbsp;pm, the
              patient books with the clinic down the street, and nobody notices until the month-end
              report.
            </p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                So I built the tool I'd want my own dentist to use. No agency retainer, no
                growth-hacking playbook, no handing you off to a junior account manager after the
                sale. You work with me — and the software does the work.
              </p>
              <p>
                We're onboarding our first Canadian clinics now. Early partners get locked-in
                pricing and direct access to the person who built the thing.
              </p>
            </div>
            <p className="mt-8 text-sm font-semibold text-ink">— The founder, ClinicPilot</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   FAQ — straight answers, Radix accordion. FAQS is also used for JSON-LD.
-------------------------------------------------------------------------- */

function FAQ() {
  return (
    <section id="faq" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div>
            <SectionHeading
              eyebrow="Questions"
              title={
                <>
                  The things clinics <Accent>always ask.</Accent>
                </>
              }
              lead="Straight answers — the same ones we'd give you on the phone."
            />
            <p className="mt-6 text-sm text-muted-foreground">
              Something else on your mind?{" "}
              <a
                href="mailto:hello@clinic-pilot.ca"
                className="font-medium text-brand underline-offset-4 hover:underline"
              >
                Email us
              </a>{" "}
              — a human replies.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger className="py-5 text-left text-base font-semibold text-ink hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="max-w-prose text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Final CTA — dark panel, pitch on the left, booking form on a white card.
   Submitting opens the founder's calendar (BOOKING_URL) in a new tab.
-------------------------------------------------------------------------- */

function FinalCTA() {
  const [form, setForm] = useState({ name: "", clinic: "", email: "", phone: "" });
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!form.name.trim() || !form.clinic.trim() || !form.email.trim()) return;
    const query =
      (BOOKING_URL.includes("?") ? "&" : "?") +
      `name=${encodeURIComponent(form.name)}&email=${encodeURIComponent(form.email)}`;
    window.open(`${BOOKING_URL}${query}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25";

  return (
    <section id="contact" className="scroll-mt-20 px-4 pb-24 pt-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-ink text-white shadow-glow">
        <div
          className="absolute inset-0 opacity-40 [background:radial-gradient(circle_at_15%_10%,rgba(14,165,233,0.35),transparent_45%),radial-gradient(circle_at_90%_90%,rgba(20,184,166,0.25),transparent_45%)]"
          aria-hidden="true"
        />
        <div className="relative grid gap-12 p-8 sm:p-14 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center">
            <p className="eyebrow eyebrow--light">Book a demo</p>
            <h2 className="mt-5 text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl">
              See it on your own phone number.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/80">
              Fifteen minutes. No slide deck. We'll walk through a real conversation on a number
              you recognize — and show you where your missed calls are going today.
            </p>
            <ul className="mt-8 space-y-3.5 text-sm text-white/80">
              {[
                "What a patient experiences, live",
                "Your missed-call numbers, pulled before the call",
                "A plan for going live in 24 hours",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-white/70" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-sm text-white/70">
              Prefer email?{" "}
              <a
                href="mailto:hello@clinic-pilot.ca"
                className="font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                hello@clinic-pilot.ca
              </a>
            </p>
          </div>

          {sent ? (
            <div className="rounded-2xl bg-white p-8 text-center text-foreground shadow-2xl sm:p-10">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[color:var(--teal)]" />
              <p className="mt-5 text-lg font-bold text-ink">Your calendar is opening…</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Pick a time that works and we'll see you there. If nothing opened, book directly:
              </p>
              <Button asChild className="mt-6 bg-brand text-white hover:bg-brand/90">
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  Open the booking page
                </a>
              </Button>
              <p className="mt-4 text-xs text-muted-foreground">
                or email{" "}
                <a href="mailto:hello@clinic-pilot.ca" className="font-medium text-brand">
                  hello@clinic-pilot.ca
                </a>
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white p-6 text-foreground shadow-2xl sm:p-8"
              noValidate
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-sm font-medium">
                    Your name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                    placeholder="Dr. Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="clinic" className="text-sm font-medium">
                    Clinic name
                  </label>
                  <input
                    id="clinic"
                    type="text"
                    required
                    value={form.clinic}
                    onChange={(e) => setForm({ ...form, clinic: e.target.value })}
                    className={inputClass}
                    placeholder="Maple Dental"
                  />
                </div>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass}
                    placeholder="jane@mapledental.ca"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="text-sm font-medium">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputClass}
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>
              <Button
                type="submit"
                size="lg"
                className="mt-6 w-full bg-brand text-white hover:bg-brand/90"
              >
                Pick a Time on Our Calendar
              </Button>
              {touched && (!form.name.trim() || !form.clinic.trim() || !form.email.trim()) && (
                <p className="mt-3 text-center text-sm text-destructive">
                  Please fill in your name, clinic name, and email.
                </p>
              )}
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Takes you to our calendar — 15 minutes, no slide deck. We reply within one
                business day.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Footer
-------------------------------------------------------------------------- */

function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <ToothLogo />
              <span className="text-lg font-bold tracking-tight">ClinicPilot</span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The after-hours front desk for Canadian dental clinics.
            </p>
            <a
              href="mailto:hello@clinic-pilot.ca"
              className="mt-4 inline-block text-sm font-medium text-brand underline-offset-4 hover:underline"
            >
              hello@clinic-pilot.ca
            </a>
          </div>
          <nav aria-label="Product">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Product
            </p>
            <ul className="mt-4 space-y-2.5">
              {[
                ["How it works", "#how"],
                ["Features", "#features"],
                ["Pricing", "#pricing"],
                ["FAQ", "#faq"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Company
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="#contact"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Book a demo
                </a>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>© 2026 ClinicPilot. All rights reserved.</p>
          <p>Built in Canada 🇨🇦</p>
        </div>
      </div>
    </footer>
  );
}

/* --------------------------------------------------------------------------
   Sticky mobile CTA — appears after the intro, hides near the contact form.
-------------------------------------------------------------------------- */

function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const intro = document.getElementById("top");
      const contact = document.getElementById("contact");
      const pastIntro = intro ? intro.getBoundingClientRect().bottom < 0 : false;
      const nearContact = contact
        ? contact.getBoundingClientRect().top < window.innerHeight * 0.7
        : false;
      setShow(pastIntro && !nearContact);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={
        "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 md:hidden " +
        (show ? "translate-y-0" : "translate-y-full")
      }
    >
      <Button asChild className="w-full bg-brand text-white shadow-soft hover:bg-brand/90">
        <a href="#contact">Book a Free Demo</a>
      </Button>
    </div>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <CinematicIntro />
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Stats />
        <Calculator />
        <Features />
        <HowItWorks />
        <Integrations />
        <Comparison />
        <Pricing />
        <Testimonials />
        <FounderNote />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <div className="h-16 md:hidden" aria-hidden="true" />
      <MobileCta />
    </div>
  );
}
