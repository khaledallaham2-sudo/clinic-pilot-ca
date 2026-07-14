import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Bot,
  Calendar,
  CheckCircle2,
  MessageSquare,
  PhoneMissed,
  RefreshCw,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import heroDashboard from "@/assets/hero-dashboard.jpg";
import { Button } from "@/components/ui/button";
import { CinematicIntro } from "@/components/CinematicIntro";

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
            ["Features", "#features"],
            ["Pricing", "#pricing"],
            ["Demo", "#contact"],
            ["Contact", "#contact"],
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
        <Button asChild className="bg-gradient-brand text-white shadow-soft hover:opacity-95">
          <a href="#contact">Book a Demo</a>
        </Button>
      </div>
    </header>
  );
}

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

function TrustBar() {
  const badges = ["Works with any phone system", "SMS-first", "Live in 24 hours", "Cancel anytime"];
  return (
    <section className="border-y border-border/60 bg-sky-soft/40 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Built for modern dental clinics
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {badges.map((b) => (
            <span
              key={b}
              className="inline-flex items-center rounded-full border border-border bg-white/70 px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm"
            >
              <CheckCircle2 className="mr-2 h-4 w-4 text-[color:var(--teal)]" />
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { stat: "30%", label: "of calls to dental offices go unanswered", solve: "We catch them all." },
    {
      stat: "85%",
      label: "of patients prefer SMS over phone calls",
      solve: "We text them instantly.",
    },
    {
      stat: "24/7",
      label: "Every missed call is a potential lost patient",
      solve: "We text them back instantly, 24/7.",
    },
  ];
  return (
    <section className="py-20">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        {stats.map((s) => (
          <div
            key={s.stat}
            className="group rounded-2xl border border-border bg-card p-8 shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
          >
            <div className="text-5xl font-extrabold text-gradient-brand">{s.stat}</div>
            <p className="mt-3 text-sm text-muted-foreground">{s.label}</p>
            <p className="mt-4 border-t border-border pt-4 text-sm font-semibold text-foreground">
              → {s.solve}
            </p>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-7xl px-4 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
        Industry estimates — your results will vary by practice.
      </p>
    </section>
  );
}

function Features() {
  const features = [
    {
      icon: PhoneMissed,
      title: "Missed Call Auto-Reply",
      desc: "Patient calls after hours? They instantly get a personalized SMS — no more lost leads, no more voicemail.",
    },
    {
      icon: Star,
      title: "Smart Review Collector",
      desc: "After each visit, patients get a thank-you text. Two hours later, a Google Review request. Turn happy patients into your best marketers.",
    },
    {
      icon: Bot,
      title: "AI FAQ Chatbot",
      desc: "Patients text questions? Our AI answers instantly — hours, pricing, services, insurance. Detects emergencies and flags them immediately.",
    },
    {
      icon: Calendar,
      title: "Appointment Reminders",
      desc: "Automated SMS reminders sent before every appointment. Cut no-shows by up to 60%.",
    },
    {
      icon: RefreshCw,
      title: "Patient Recall System",
      desc: "Automatically finds patients who haven't visited in 6+ months and sends personalized rebooking texts. Recover lost revenue on autopilot.",
    },
  ];
  return (
    <section id="features" className="bg-sky-soft/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Every patient touchpoint, <span className="text-gradient-brand">automated</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Five tools working together to fill your schedule, delight patients, and grow your
            reviews.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl border border-border bg-card p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-soft">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Connect",
      desc: "We integrate with your phone system and calendar in 24 hours.",
    },
    {
      n: "02",
      title: "Customize",
      desc: "We tailor scripts, timing, and workflows to your practice.",
    },
    { n: "03", title: "Grow", desc: "Watch no-shows drop, reviews climb, and schedules fill up." },
  ];
  return (
    <section id="how" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Live in 24 hours. <span className="text-gradient-brand">Zero hassle.</span>
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.n}
              className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-card"
            >
              <span className="absolute -right-2 -top-4 text-7xl font-black text-gradient-brand opacity-20">
                {s.n}
              </span>
              <h3 className="text-xl font-bold text-foreground">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$199 CAD",
      featured: false,
      features: [
        "Missed Call Auto-Reply",
        "Smart Review Collector",
        "SMS + Webhook integration",
        "Email support",
      ],
    },
    {
      name: "Pro",
      price: "$399 CAD",
      featured: true,
      features: [
        "Everything in Starter, plus:",
        "AI FAQ Chatbot (powered by AI)",
        "Appointment Reminders",
        "Patient Recall System",
        "Priority support",
        "Monthly performance reports",
      ],
    },
  ];
  return (
    <section id="pricing" className="bg-sky-soft/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Simple, transparent <span className="text-gradient-brand">pricing</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Pays for itself with a single recovered no-show.
          </p>
        </div>
        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          {plans.map((p) => (
            <div
              key={p.name}
              className={
                "relative rounded-2xl border bg-card p-8 shadow-card transition-all " +
                (p.featured
                  ? "border-transparent ring-2 ring-[color:var(--brand)] shadow-soft md:-translate-y-2"
                  : "border-border hover:-translate-y-1")
              }
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-brand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-soft">
                  Most Popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-foreground">{p.name}</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-foreground">{p.price}</span>
                <span className="text-sm text-muted-foreground">/month</span>
              </div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--teal)]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className={
                  "mt-8 w-full " +
                  (p.featured ? "bg-gradient-brand text-white shadow-soft hover:opacity-95" : "")
                }
                variant={p.featured ? "default" : "outline"}
              >
                <a href="#contact">Book a Demo</a>
              </Button>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-dashed border-border bg-card p-6 text-center">
          <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-4">
            <Zap className="h-5 w-5 text-[color:var(--brand)]" />
            <p className="text-sm">
              <span className="font-semibold text-foreground">
                One-time Setup Fee: $499 CAD one-time —{" "}
              </span>
              <span className="text-muted-foreground">
                Full onboarding, customization, and integration with your existing systems.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FounderPromise() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Why dental clinics choose ClinicPilot
          </h2>
        </div>
        <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-border bg-card p-8 shadow-card sm:p-12">
          <div className="text-center">
            <h3 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Built by an automation specialist,{" "}
              <span className="text-gradient-brand">not an agency.</span>
            </h3>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              Hi, I'm the founder of ClinicPilot. I built this platform hands-on to solve the exact
              problems I saw Canadian dental clinics struggling with: missed calls, no-shows, and
              follow-ups falling through the cracks. You get direct support from me, not a rotating
              account manager.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              We're onboarding our first Canadian clinics now — early partners get founder-level
              support and locked-in pricing.
            </p>
            <div className="mt-8">
              <Button asChild className="bg-gradient-brand text-white shadow-soft hover:opacity-95">
                <a href="#contact">Book Your Free Demo</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  const [form, setForm] = useState({ name: "", clinic: "", email: "", phone: "" });
  const [touched, setTouched] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!form.name.trim() || !form.clinic.trim() || !form.email.trim()) return;
    const subject = encodeURIComponent(`Demo request from ${form.name} at ${form.clinic}`);
    const body = encodeURIComponent(
      `Hi,\n\nI'd like to book a ClinicPilot demo.\n\nName: ${form.name}\nClinic: ${form.clinic}\nEmail: ${form.email}\nPhone: ${form.phone || "Not provided"}\n\nThanks,\n${form.name}`,
    );
    window.location.href = `mailto:hello@clinic-pilot.ca?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="px-4 pb-24 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl bg-gradient-brand p-10 shadow-glow sm:p-16">
        <div className="absolute inset-0 opacity-20 [background:radial-gradient(circle_at_20%_20%,white,transparent_40%),radial-gradient(circle_at_80%_80%,white,transparent_40%)]" />
        <div className="relative">
          <MessageSquare className="mx-auto h-10 w-10 text-white/90" />
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to Automate Your Practice?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/90">
            Book a 15-minute demo. We'll show you exactly how ClinicPilot works with your clinic.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 max-w-xl space-y-4 text-left"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-white/90">
                  Your name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-white/30 bg-white/90 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-white focus:outline-none focus:ring-2 focus:ring-white/50"
                  placeholder="Dr. Jane Doe"
                />
              </div>
              <div>
                <label htmlFor="clinic" className="block text-sm font-medium text-white/90">
                  Clinic name
                </label>
                <input
                  id="clinic"
                  type="text"
                  required
                  value={form.clinic}
                  onChange={(e) => setForm({ ...form, clinic: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-white/30 bg-white/90 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-white focus:outline-none focus:ring-2 focus:ring-white/50"
                  placeholder="Maple Dental"
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white/90">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-white/30 bg-white/90 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-white focus:outline-none focus:ring-2 focus:ring-white/50"
                  placeholder="jane@mapledental.ca"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-white/90">
                  Phone
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-white/30 bg-white/90 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-white focus:outline-none focus:ring-2 focus:ring-white/50"
                  placeholder="(555) 123-4567"
                />
              </div>
            </div>
            <Button
              type="submit"
              size="lg"
              className="mt-2 w-full bg-white text-[color:var(--brand)] hover:bg-white/90"
            >
              Send Demo Request
            </Button>
            {touched && (!form.name.trim() || !form.clinic.trim() || !form.email.trim()) && (
              <p className="text-center text-sm text-white/90">
                Please fill in your name, clinic name, and email.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-sky-soft/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <ToothLogo />
            <span className="text-lg font-bold tracking-tight">ClinicPilot</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">AI automation for dental practices.</p>
        </div>
        <nav className="flex flex-wrap items-start gap-x-8 gap-y-3 md:justify-end">
          {[
            ["Features", "#features"],
            ["Pricing", "#pricing"],
            ["Contact", "#contact"],
            ["Privacy Policy", "#"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
          © 2026 ClinicPilot. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <CinematicIntro />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Stats />
        <Features />
        <HowItWorks />
        <Pricing />
        <FounderPromise />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
