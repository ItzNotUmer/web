import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Globe2, Factory, ShieldCheck, BadgeDollarSign, MapPinned, Phone, Mail, Building2 } from "lucide-react";

/**
 * Universal Business Trade Hub — Futuristic Single-File React Site (UPDATED)
 * - Kept original structure; applied requested textual and interaction edits.
 * - Removed the Products section from the page flow (kept functions out to avoid unused anchors).
 * - Animated stat counters on scroll, updated numbers and labels.
 * - Updated hero and about copy to reference industries (textile/garment, packaging).
 * - Badges changed to "3 Decades" / "2 Decades in China" and now animate on hover.
 * - Network map pins updated (Sialkot, Karachi, Lahore, Guangzhou, Dubai) and show subtle pulse.
 * - "Precision where it matters" boxes have hover animation.
 */

const LOGO_URL = "https://cdn.jsdelivr.net/gh/tabler/tabler-icons/logo.svg";

export default function UniversalTradeHub() {
  return (
    <div className="min-h-screen bg-[#0f141b] text-white selection:bg-teal-300/40 selection:text-white">
      <SiteChrome />
      <Hero />
      <About />
      <Network />
      <WhyUs />
      <Contact />
      <Footer />
    </div>
  );
}

function SiteChrome() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.nav
        className="mx-auto mt-4 w-[92%] rounded-2xl border border-white/10 bg-white/5 backdrop-blur supports-[backdrop-filter]:bg-white/5"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex items-center justify-between px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Universal Business Trade Hub" className="h-9 w-9 rounded-xl ring-1 ring-white/10" />
            <div className="text-left leading-tight">
              <span className="block text-sm/none text-white/70">Universal Business</span>
              <span className="block text-base font-medium tracking-wide text-white">Trade Hub</span>
            </div>
          </div>
          <div className="hidden items-center gap-6 md:flex">
            {[
              ["About", "#about"],
              ["Network", "#network"],
              ["Why Us", "#whyus"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a key={label} href={href} className="text-sm text-white/70 transition-colors hover:text-white">
                {label}
              </a>
            ))}
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-teal-500/90 px-4 py-2 text-sm text-[#0b1117] shadow-lg shadow-teal-500/20 transition hover:bg-teal-400"
            >
              Get a Quote <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </motion.nav>
    </header>
  );
}

function Hero() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section className="relative isolate overflow-hidden pt-28">
      <GradientMesh />
      <motion.div style={{ y }} className="pointer-events-none absolute inset-0 -z-10">
        <ParticleField />
      </motion.div>

      <div className="mx-auto grid w-[92%] max-w-7xl grid-cols-1 items-center gap-10 py-24 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-white/60">From Pakistan & China to the world</p>
          <h1 className="text-4xl font-medium tracking-tight md:text-6xl">
            Global Trade.
            <span className="block text-teal-300">Future Vision.</span>
            <span className="block">Timeless Quality.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-white/70 md:text-lg">
            Three decades of experience serving the <span className="text-white">textile & garment</span> and <span className="text-white">packaging</span> industries worldwide. Our direct factory relationships, a two-decade China office, and in-house manufacturing in Pakistan ensure strict quality control and competitive pricing.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#whyus" className="rounded-xl bg-white px-5 py-3 text-sm text-[#0b1117] shadow-lg shadow-white/10 transition hover:shadow-white/20">
              Explore Offerings
            </a>
            <a href="#contact" className="rounded-xl border border-white/20 px-5 py-3 text-sm text-white/90 transition hover:border-white/40">
              Talk to Sales
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-white/80">
            <motion.div whileHover={{ scale: 1.06 }} className="text-base transform-gpu">
              <Badge text="3 Decades" />
            </motion.div>
            <motion.div whileHover={{ scale: 1.06 }} className="text-base transform-gpu">
              <Badge text="2 Decades in China" />
            </motion.div>
            <motion.div whileHover={{ scale: 1.06 }} className="text-base transform-gpu">
              <Badge text="Global Export" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <HoloCard />
        </motion.div>
      </div>
    </section>
  );
}

function Badge({ text }: { text: string }) {
  return <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1">{text}</span>;
}

function HoloCard() {
  return (
    <motion.div
      whileHover={{ rotateX: 2, rotateY: -2 }}
      className="relative mx-auto aspect-[4/3] w-full max-w-lg rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.06] p-4 shadow-2xl shadow-black/40 backdrop-blur"
    >
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_30%_30%,rgba(45,212,191,0.12),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(45,212,191,0.08),transparent_30%)]" />
      <div className="relative grid h-full grid-cols-2 gap-4">
        <HoloTile icon={<Factory />} title="Manufacturing" desc="In-house unit in Sialkot, Pakistan for strict QC & speed." />
        <HoloTile icon={<Building2 />} title="China Office" desc="Two decades of direct factory relationships." />
        <HoloTile icon={<ShieldCheck />} title="Quality First" desc="Audits, sampling, SGS/Intertek workflows." />
        <HoloTile icon={<BadgeDollarSign />} title="Best Pricing" desc="Lean ops + bulk sourcing = savings." />
      </div>
    </motion.div>
  );
}

function HoloTile({ icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      className="group rounded-2xl border border-white/10 bg-white/5 p-4 shadow-inner shadow-teal-500/10"
    >
      <div className="mb-3 flex items-center gap-2 text-white/80">
        <span className="rounded-xl bg-teal-400/15 p-2 text-teal-300 ring-1 ring-teal-300/20">{icon}</span>
        <p className="text-sm">{title}</p>
      </div>
      <p className="text-xs text-white/60">{desc}</p>
    </motion.div>
  );
}

function About() {
  return (
    <section id="about" className="relative mx-auto w-[92%] max-w-7xl py-24">
      <SectionHeader eyebrow="Who we are" title="A connected trade engine" subtitle="Not a catalog — a global system that moves your materials faster, safer, cheaper." />

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        <CardStat label="Decades of excellence" value={3} suffix="" />
        <CardStat label="Countries served" value={87} suffix="+" />
        <CardStat label="Factories partnered" value={378} suffix="+" />
      </div>

      <motion.div className="mt-10 rounded-3xl border border-white/10 p-6 md:p-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p className="max-w-3xl text-white/70">
          We supply a comprehensive range of products for the garment manufacturing sector — including zippers, all categories of industrial and masking tapes, polypropylene (PP) products (sheets, woven and nonwoven), and precision instruments and consumables used across apparel production. Our Pakistan manufacturing and China sourcing offices form an integrated supply chain ensuring consistency from sampling through shipment.
        </p>
        <ul className="mt-6 grid grid-cols-1 gap-3 text-sm text-white/70 md:grid-cols-2">
          <li>• Rapid sampling & specification matching</li>
          <li>• Transparent QC with photo/video reporting</li>
          <li>• Flexible MOQs and logistics</li>
          <li>• Dedicated account managers</li>
        </ul>
      </motion.div>
    </section>
  );
}

function CardStat({ label, value, suffix = "" }: { label: string; value: number; suffix?: string }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const duration = 1400;
          const start = performance.now();
          const from = 0;
          const to = value;
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const current = Math.floor(from + (to - from) * progress);
            setCount(current);
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          obs.disconnect();
        }
      });
    }, { threshold: 0.5 });

    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
      <p className="text-4xl font-medium text-white">{count}{suffix}</p>
      <p className="mt-1 text-sm text-white/60">{label}</p>
    </motion.div>
  );
}

function Network() {
  return (
    <section id="network" className="relative mx-auto w-[92%] max-w-7xl py-24">
      <SectionHeader eyebrow="Network" title="A live map of movement" subtitle="Asia, Middle East, Africa, and Europe — connected through our sourcing and logistics." />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6"
      >
        <div className="absolute right-4 top-4 hidden rounded-xl bg-teal-400/15 px-3 py-1 text-xs text-teal-200 ring-1 ring-teal-300/20 md:block">
          Interactive Preview
        </div>
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <p className="max-w-md text-white/70">
              Our China office (two decades) anchors direct factory relationships, while our Pakistan manufacturing (Sialkot) delivers speed and precise quality control. We optimize routing through the closest ports to reduce lead times and cost.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 text-sm text-white/70 sm:grid-cols-2">
              <div className="flex items-center gap-2"><MapPinned className="h-4 w-4 text-teal-300" /> Sialkot, PK — Manufacturing</div>
              <div className="flex items-center gap-2"><MapPinned className="h-4 w-4 text-teal-300" /> Karachi, PK — Office</div>
              <div className="flex items-center gap-2"><MapPinned className="h-4 w-4 text-teal-300" /> Lahore, PK — Office</div>
              <div className="flex items-center gap-2"><MapPinned className="h-4 w-4 text-teal-300" /> Guangzhou, CN — Office</div>
              <div className="flex items-center gap-2"><MapPinned className="h-4 w-4 text-teal-300" /> Dubai, AE — Office</div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <Globe />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Globe() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 to-white/[0.02]" />
      <div className="absolute inset-3 rounded-full border border-white/15" />
      <div className="absolute inset-0 animate-[spin_24s_linear_infinite] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(45,212,191,0.12),transparent_40%)]" />
      <svg viewBox="0 0 200 200" className="absolute inset-0">
        <defs>
          <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#5eead4" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        {/* Lat/Lon lines */}
        {[...Array(6)].map((_, i) => (
          <circle key={i} cx="100" cy="100" r={20 + i * 15} fill="none" stroke="url(#g)" strokeOpacity="0.25" />
        ))}
        {[...Array(7)].map((_, i) => (
          <path key={i} d={`M ${10} ${20 + i * 22} C 70 ${10 + i * 22}, 130 ${30 + i * 22}, 190 ${20 + i * 22}`} fill="none" stroke="url(#g)" strokeOpacity="0.25" />
        ))}
      </svg>

      {/* Animated pins overlay (approx positions) */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.span className="absolute rounded-full bg-teal-300" style={{ left: "38%", top: "55%", width: 8, height: 8 }} animate={{ scale: [1, 1.6, 1] }} transition={{ duration: 2, repeat: Infinity }} />
        <motion.span className="absolute rounded-full bg-teal-300" style={{ left: "35%", top: "65%", width: 8, height: 8 }} animate={{ scale: [1, 1.6, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.3 }} />
        <motion.span className="absolute rounded-full bg-teal-300" style={{ left: "40%", top: "62%", width: 8, height: 8 }} animate={{ scale: [1, 1.6, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.6 }} />
        <motion.span className="absolute rounded-full bg-teal-300" style={{ left: "80%", top: "30%", width: 8, height: 8 }} animate={{ scale: [1, 1.6, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.9 }} />
        <motion.span className="absolute rounded-full bg-teal-300" style={{ left: "62%", top: "48%", width: 8, height: 8 }} animate={{ scale: [1, 1.6, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 1.2 }} />
      </div>

      <div className="absolute inset-0 grid place-items-center">
        <div className="flex items-center gap-2 rounded-2xl bg-teal-400/10 px-3 py-1 text-xs text-teal-200 ring-1 ring-teal-300/20">
          <Globe2 className="h-4 w-4" /> Live Network
        </div>
      </div>
    </div>
  );
}

function WhyUs() {
  const items = [
    { icon: <Factory />, title: "In-house Manufacturing", desc: "Pakistan-based unit for rapid production and QC." },
    { icon: <Building2 />, title: "China Sourcing", desc: "Two decades of trusted factory relationships." },
    { icon: <ShieldCheck />, title: "Assured Quality", desc: "Standards, sampling, and third-party testing." },
    { icon: <BadgeDollarSign />, title: "Best Price", desc: "Lean ops + scale purchasing beat market rates." },
  ];

  return (
    <section id="whyus" className="relative mx-auto w-[92%] max-w-7xl py-24">
      <SectionHeader eyebrow="Why choose us" title="Precision where it matters" subtitle="We tune for price, performance, and delivery — in that order of your choosing." />
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.04, y: -6 }}
            transition={{ delay: i * 0.05 }}
            className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6"
          >
            <div className="mb-2 inline-flex rounded-xl bg-teal-400/15 p-2 text-teal-300 ring-1 ring-teal-300/20">{it.icon}</div>
            <h4 className="text-base text-white">{it.title}</h4>
            <p className="mt-1 text-sm text-white/65">{it.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative mx-auto w-[92%] max-w-7xl py-24">
      <SectionHeader eyebrow="Contact" title="Open a sourcing channel" subtitle="Tell us what you need — we’ll match spec, price, and timeline."></SectionHeader>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto mt-10 max-w-3xl rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-8"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="Name" placeholder="Your name" />
          <Field label="Company" placeholder="Company name" />
          <Field label="Email" type="email" placeholder="name@company.com" />
          <Field label="Phone / WhatsApp" placeholder="+92 … / +86 …" />
        </div>
        <Field label="What are you looking for?" placeholder="Masking tape specs, PP sheet thickness, quantities, target price…" textarea />
        <button type="submit" className="mt-4 w-full rounded-xl bg-teal-500/90 px-5 py-3 text-sm text-[#0b1117] shadow-lg shadow-teal-500/20 transition hover:bg-teal-400">
          Send Inquiry
        </button>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-sm text-white/70">
          <span className="inline-flex items-center gap-2"><Phone className="h-4 w-4 text-teal-300" /> +92 / +86</span>
          <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4 text-teal-300" /> sales@yourdomain.com</span>
        </div>
      </motion.form>
    </section>
  );
}

function Field({ label, placeholder, textarea, type = "text" }: { label: string; placeholder: string; textarea?: boolean; type?: string }) {
  return (
    <label className="group mt-3 block">
      <span className="mb-2 block text-xs uppercase tracking-wide text-white/60">{label}</span>
      {textarea ? (
        <textarea
          placeholder={placeholder}
          className="h-32 w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none ring-0 transition placeholder:text-white/30 focus:border-white/30"
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none ring-0 transition placeholder:text-white/30 focus:border-white/30"
        />
      )}
    </label>
  );
}

function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10 py-10">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(600px_200px_at_50%_0%,rgba(45,212,191,0.08),transparent)]" />
      <div className="mx-auto flex w-[92%] max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex items-center gap-3">
          <img src={LOGO_URL} alt="UBTH" className="h-8 w-8 rounded-lg ring-1 ring-white/10" />
          <span className="text-sm text-white/70">© {new Date().getFullYear()} Universal Business Trade Hub</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-white/70">
          <a href="#about" className="hover:text-white">About</a>
          <a href="#network" className="hover:text-white">Network</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </div>
    </footer>
  );
}

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xs uppercase tracking-[0.25em] text-white/60">
        {eyebrow}
      </motion.p>
      <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-2 text-3xl font-medium md:text-4xl">
        {title}
      </motion.h2>
      <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-3 text-sm text-white/70 md:text-base">
        {subtitle}
      </motion.p>
    </div>
  );
}

function GradientMesh() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-20">
      {/* Deep backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f141b] via-[#0f141b] to-[#0b1117]" />
      {/* Teal glow accents */}
      <div className="absolute -left-40 top-32 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl" />
      <div className="absolute right-[-5rem] top-20 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute bottom-[-6rem] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-teal-300/10 blur-3xl" />
    </div>
  );
}

function ParticleField() {
  // Deterministic pseudo-random points for a subtle starfield
  const points = useMemo(() => Array.from({ length: 120 }, (_, i) => ({
    left: (i * 73) % 100,
    top: (i * 37) % 100,
    size: (i % 3) + 1,
    delay: (i % 10) * 0.2,
  })), []);

  return (
    <div className="absolute inset-0">
      {points.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-white/50"
          style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.6, 0] }}
          transition={{ duration: 4, delay: p.delay, repeat: Infinity, repeatType: "mirror" }}
        />
      ))}
    </div>
  );
}
