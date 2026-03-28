import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart2,
  BookOpen,
  ChevronRight,
  Cpu,
  Download,
  Droplets,
  ExternalLink,
  Menu,
  Play,
  Radio,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const MANUAL_PDF =
  "/assets/uploads/manual_for_toy_1-019d31d0-ad4b-708c-b932-ed092ea29173-1.pdf";

// ── Nav ─────────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Gallery", href: "#gallery" },
  { label: "Videos", href: "#videos" },
  { label: "Manual", href: "#manual" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      {/* Utility strip */}
      <div className="w-full bg-navy-900 text-center py-1.5">
        <p className="text-xs text-muted-foreground tracking-widest uppercase">
          Electro Architect &nbsp;·&nbsp; Build | Create | Illuminate
        </p>
      </div>

      {/* Main navbar */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-navy-800/95 backdrop-blur-md shadow-lg shadow-black/30"
            : "bg-navy-800/80 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <a
              href="#home"
              className="flex items-center gap-2 group"
              data-ocid="nav.link"
            >
              <div className="w-8 h-8 rounded-lg bg-yellow-500 flex items-center justify-center group-hover:shadow-glow transition-shadow">
                <Zap className="w-5 h-5 text-navy-900" />
              </div>
              <span className="font-extrabold text-lg text-foreground tracking-tight">
                Electro <span className="text-yellow">Architect</span>
              </span>
            </a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid="nav.link"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:block">
              <a href="#home">
                <Button
                  data-ocid="nav.primary_button"
                  className="bg-yellow-500 text-navy-900 font-bold hover:bg-yellow-400 rounded-full px-5 shadow-glow transition-all"
                >
                  Explore VoltCity <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </a>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              data-ocid="nav.toggle"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden bg-navy-800 border-t border-white/10"
            >
              <div className="px-4 py-4 flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    data-ocid="nav.link"
                    onClick={() => setOpen(false)}
                    className="text-sm font-medium text-muted-foreground hover:text-yellow py-1"
                  >
                    {link.label}
                  </a>
                ))}
                <Button
                  type="button"
                  className="w-full bg-yellow-500 text-navy-900 font-bold hover:bg-yellow-400 rounded-full"
                  data-ocid="nav.primary_button"
                  onClick={() => {
                    setOpen(false);
                    window.location.hash = "#home";
                  }}
                >
                  Explore VoltCity
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center overflow-hidden section-padding"
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.5 0.06 225 / 0.4) 1px, transparent 1px), linear-gradient(90deg, oklch(0.5 0.06 225 / 0.4) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute top-1/2 right-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "oklch(0.88 0.17 95)" }}
      />
      <div
        className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full opacity-10 blur-3xl"
        style={{ background: "oklch(0.6 0.18 230)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6 border border-yellow-500/30"
              style={{
                background: "oklch(0.88 0.17 95 / 0.12)",
                color: "oklch(0.88 0.17 95)",
              }}
            >
              <Zap className="w-3.5 h-3.5" />
              STEM Innovation Award 2026
            </div>

            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-none mb-2">
              <span className="text-foreground">VOLT</span>
              <span className="text-yellow">CITY</span>
            </h1>

            <p className="text-lg sm:text-xl font-medium text-muted-foreground mt-4 mb-8 max-w-lg leading-relaxed">
              The Smart City STEM Toy for the{" "}
              <span className="text-foreground font-semibold">
                Next Generation of Engineers
              </span>
              . Build circuits, simulate smart infrastructure, and illuminate
              your city.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href={MANUAL_PDF} download>
                <Button
                  data-ocid="hero.primary_button"
                  size="lg"
                  className="bg-yellow-500 text-navy-900 font-bold text-base hover:bg-yellow-400 rounded-xl px-8 shadow-glow transition-all hover:scale-105"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Manual
                </Button>
              </a>
              <a href="#gallery">
                <Button
                  data-ocid="hero.secondary_button"
                  size="lg"
                  variant="outline"
                  className="border-white/20 text-foreground hover:bg-white/10 rounded-xl px-8 font-semibold"
                >
                  View Gallery
                </Button>
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse-glow" />
                <span>830-Point Breadboard</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse-glow" />
                <span>Piezoelectric Sensors</span>
              </div>
            </div>
          </motion.div>

          {/* Right column – hero illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden card-border glow-blue">
              <img
                src="/assets/generated/voltcity-hero.dim_800x600.png"
                alt="VoltCity smart city circuit illustration"
                className="w-full h-auto object-cover"
              />
              {/* Overlay corner badge */}
              <div
                className="absolute top-4 right-4 px-3 py-1.5 rounded-lg text-xs font-bold"
                style={{
                  background: "oklch(0.88 0.17 95 / 0.9)",
                  color: "oklch(0.14 0.04 241)",
                }}
              >
                Team TC26-GF-029
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Gallery ──────────────────────────────────────────────────────────────────
const GALLERY_ITEMS = [
  {
    label: "VoltCity – Street View",
    src: "/assets/uploads/whatsapp_image_2026-03-28_at_3.27.14_am-019d3171-b3b8-7173-bdf8-c446db473af9-1.jpeg",
  },
  {
    label: "VoltCity – City Intersection",
    src: "/assets/uploads/whatsapp_image_2026-03-28_at_3.27.14-019d3171-b41e-732e-89a1-edd5f984d0cd-2.jpeg",
  },
  {
    label: "VoltCity – Park & Roads",
    src: "/assets/uploads/whatsapp_image_2026-03-28_at_3.27.15_am-019d3171-b49b-7494-a644-aeebc0620682-3.jpeg",
  },
  {
    label: "VoltCity – Aerial Overview",
    src: "/assets/uploads/whatsapp_image_2026-03-28_at_3.27.13_am-019d3171-b4b9-721b-90ac-1a6882efb234-4.jpeg",
  },
  {
    label: "VoltCity – Full Circuit Layout",
    src: "/assets/uploads/whatsapp_image_2026-03-28_at_3.27.12_am-019d3171-b4c8-762c-b4ff-d957d677d636-5.jpeg",
  },
];

function GallerySection() {
  return (
    <section id="gallery" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 border border-yellow-500/30"
            style={{
              background: "oklch(0.88 0.17 95 / 0.1)",
              color: "oklch(0.88 0.17 95)",
            }}
          >
            Product Gallery
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Product <span className="text-yellow">Showcase</span>
          </h2>
          <p className="mt-2 text-muted-foreground max-w-xl">
            High-resolution photos of the VoltCity prototype — from individual
            buildings to the full breadboard circuit setup.
          </p>
        </motion.div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          data-ocid="gallery.list"
        >
          {GALLERY_ITEMS.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              data-ocid={`gallery.item.${i + 1}`}
              className="group relative rounded-xl overflow-hidden card-border shadow-card hover:glow-blue transition-all duration-300 cursor-pointer"
              style={{ background: "oklch(0.22 0.05 240)" }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div
                className="absolute bottom-0 left-0 right-0 p-3"
                style={{
                  background:
                    "linear-gradient(to top, oklch(0.14 0.04 241 / 0.95), transparent)",
                }}
              >
                <p className="text-xs font-semibold text-foreground">
                  {item.label}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Video card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 5 * 0.08 }}
            data-ocid="gallery.item.6"
            className="group relative rounded-xl overflow-hidden card-border shadow-card hover:glow-blue transition-all duration-300"
            style={{ background: "oklch(0.22 0.05 240)" }}
          >
            <div className="aspect-[4/3] overflow-hidden">
              <video
                src="/assets/uploads/ai_generated_video-019d31d0-af32-76ca-814f-d8d5c1aa6874-1.mp4"
                controls
                preload="metadata"
                className="w-full h-full object-cover"
              >
                <track kind="captions" />
              </video>
            </div>
            <div
              className="absolute bottom-0 left-0 right-0 p-3 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, oklch(0.14 0.04 241 / 0.95), transparent)",
              }}
            >
              <p className="text-xs font-semibold text-foreground">
                VoltCity – Prototype Demo
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Videos ───────────────────────────────────────────────────────────────────
const VIDEO_ITEMS = [
  {
    title: "Speed Breaker Demo",
    description:
      "Watch Non-Newtonian fluid speed breakers in action — shear-thickening fluid responds to pressure from vehicles.",
    youtubeId: null as string | null,
  },
  {
    title: "Parallel Circuit Mission",
    description:
      "See how the parallel circuit powers multiple city buildings independently using the 830-point breadboard.",
    youtubeId: null as string | null,
  },
];

function VideoCard({
  video,
  index,
}: { video: (typeof VIDEO_ITEMS)[0]; index: number }) {
  const [playing, setPlaying] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      data-ocid={`videos.item.${index + 1}`}
      className="rounded-xl overflow-hidden card-border shadow-card"
      style={{ background: "oklch(0.22 0.05 240)" }}
    >
      {/* Video embed area */}
      <div className="relative aspect-video bg-navy-900 overflow-hidden">
        {video.youtubeId && playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <button
            type="button"
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 w-full border-none"
            onClick={() => video.youtubeId && setPlaying(true)}
            style={{
              background:
                "radial-gradient(ellipse at center, oklch(0.26 0.07 240) 0%, oklch(0.14 0.04 241) 100%)",
            }}
          >
            {/* Circuit grid overlay */}
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(oklch(0.88 0.17 95) 1px, transparent 1px), linear-gradient(90deg, oklch(0.88 0.17 95) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
            <button
              type="button"
              className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-glow"
              style={{ background: "oklch(0.88 0.17 95)" }}
              data-ocid={`videos.item.${index + 1}.button`}
              aria-label={`Play ${video.title}`}
            >
              <Play
                className="w-7 h-7 text-navy-900 ml-1"
                fill="currentColor"
              />
            </button>
            <div className="text-center z-10 px-6">
              <p className="text-sm text-muted-foreground">
                {video.youtubeId ? "Click to play" : "Video coming soon"}
              </p>
            </div>
          </button>
        )}
      </div>

      {/* Card body */}
      <div className="p-5">
        <h3 className="font-bold text-lg text-foreground mb-1">
          {video.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {video.description}
        </p>
      </div>
    </motion.div>
  );
}

function VideoSection() {
  return (
    <section id="videos" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 border border-yellow-500/30"
            style={{
              background: "oklch(0.88 0.17 95 / 0.1)",
              color: "oklch(0.88 0.17 95)",
            }}
          >
            Demonstrations
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
            The Lab <span className="text-yellow">in Action</span>
          </h2>
          <p className="mt-2 text-muted-foreground max-w-xl">
            Watch our prototype experiments — from Non-Newtonian fluid speed
            breakers to parallel circuit city power missions.
          </p>
        </motion.div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          data-ocid="videos.list"
        >
          {VIDEO_ITEMS.map((video, i) => (
            <VideoCard key={video.title} video={video} index={i} />
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Have a YouTube link? Share it and we'll embed your demo video here.
        </p>
      </div>
    </section>
  );
}

// ── Resource Centre ───────────────────────────────────────────────────────────
function ResourceSection() {
  return (
    <section id="manual" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 border border-yellow-500/30"
            style={{
              background: "oklch(0.88 0.17 95 / 0.1)",
              color: "oklch(0.88 0.17 95)",
            }}
          >
            Documentation
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
                Resource <span className="text-yellow">Centre</span>
              </h2>
              <p className="mt-2 text-muted-foreground max-w-xl">
                Everything you need to build your VoltCity. Download the manual,
                read instructions, and explore our market research.
              </p>
            </div>
            <a href={MANUAL_PDF} download className="shrink-0">
              <Button
                data-ocid="manual.secondary_button"
                className="bg-yellow-500 text-navy-900 font-bold hover:bg-yellow-400 rounded-xl shadow-glow"
              >
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </a>
          </div>
        </motion.div>

        <Tabs
          defaultValue="instructions"
          className="w-full"
          data-ocid="manual.panel"
        >
          <TabsList
            className="mb-8 p-1 rounded-full h-auto gap-1"
            style={{ background: "oklch(0.22 0.05 240)" }}
          >
            <TabsTrigger
              value="instructions"
              data-ocid="manual.tab"
              className="rounded-full px-6 py-2 text-sm font-semibold data-[state=active]:bg-yellow-500 data-[state=active]:text-navy-900 data-[state=active]:shadow-glow"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Instructions
            </TabsTrigger>
            <TabsTrigger
              value="research"
              data-ocid="manual.tab"
              className="rounded-full px-6 py-2 text-sm font-semibold data-[state=active]:bg-yellow-500 data-[state=active]:text-navy-900 data-[state=active]:shadow-glow"
            >
              <BarChart2 className="w-4 h-4 mr-2" />
              Market Research
            </TabsTrigger>
          </TabsList>

          <TabsContent value="instructions">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl p-8 card-border shadow-card"
              style={{ background: "oklch(0.22 0.05 240)" }}
            >
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-yellow" />
                    VoltCity User Manual
                  </h3>
                  <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
                    <p>
                      The VoltCity User Manual provides step-by-step
                      instructions for assembling your smart city model, wiring
                      the 830-point breadboard, and connecting piezoelectric
                      sensors for interactive speed breakers.
                    </p>
                    <p>
                      <span className="text-foreground font-semibold">
                        Chapters include:
                      </span>
                    </p>
                    <ul className="space-y-2">
                      {[
                        "Chapter 1 — Unboxing & Component Overview",
                        "Chapter 2 — Building the Cardboard City Model",
                        "Chapter 3 — Breadboard Circuit Assembly",
                        "Chapter 4 — Non-Newtonian Speed Breaker Setup",
                        "Chapter 5 — Parallel Circuit Mission & LED Grid",
                        "Chapter 6 — Piezoelectric Sensor Calibration",
                      ].map((ch) => (
                        <li key={ch} className="flex items-start gap-2">
                          <ChevronRight className="w-4 h-4 text-yellow mt-0.5 shrink-0" />
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Download CTA */}
                <div
                  className="w-full md:w-64 rounded-xl p-6 text-center shrink-0 card-border"
                  style={{ background: "oklch(0.18 0.045 240)" }}
                >
                  <div className="w-12 h-12 rounded-xl bg-yellow-500/15 flex items-center justify-center mx-auto mb-3">
                    <Download className="w-6 h-6 text-yellow" />
                  </div>
                  <p className="text-foreground font-bold mb-1">User Manual</p>
                  <p className="text-xs text-muted-foreground mb-4">
                    PDF · v1.0 · 2026
                  </p>
                  <a href={MANUAL_PDF} download>
                    <Button
                      data-ocid="manual.primary_button"
                      className="w-full bg-yellow-500 text-navy-900 font-bold hover:bg-yellow-400 rounded-xl shadow-glow"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          </TabsContent>

          <TabsContent value="research">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl p-8 card-border shadow-card"
              style={{ background: "oklch(0.22 0.05 240)" }}
            >
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-yellow" />
                Market Research Insights
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {[
                  {
                    stat: "₹1.8Cr",
                    label: "STEM toy market size (India, 2025)",
                    note: "Growing at 18% CAGR",
                  },
                  {
                    stat: "74%",
                    label: "Parents prefer hands-on STEM kits",
                    note: "Over digital-only solutions",
                  },
                  {
                    stat: "3–12",
                    label: "Core target age range (years)",
                    note: "Peak STEM curiosity window",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl p-5 card-border text-center"
                    style={{ background: "oklch(0.18 0.045 240)" }}
                  >
                    <p className="text-3xl font-extrabold text-yellow mb-1">
                      {item.stat}
                    </p>
                    <p className="text-sm text-foreground font-medium mb-1">
                      {item.label}
                    </p>
                    <p className="text-xs text-muted-foreground">{item.note}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  The STEM toy segment in India is experiencing explosive growth
                  driven by parental awareness of 21st-century skills. VoltCity
                  occupies a unique position — combining real electronics
                  (breadboards, LEDs, piezo sensors) with creative city-building
                  play.
                </p>
                <p>
                  Competitive analysis shows no current product combining
                  Non-Newtonian fluid mechanics with electronics at this price
                  point, giving Electro Architect a first-mover advantage in the
                  "experimental STEM" sub-category.
                </p>
              </div>
              <div className="mt-6">
                <Button
                  variant="outline"
                  data-ocid="research.secondary_button"
                  className="border-yellow-500/30 text-yellow hover:bg-yellow-500/10 rounded-xl"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Full Research Report
                </Button>
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

// ── Technical Specs ───────────────────────────────────────────────────────────
const SPECS = [
  {
    Icon: Cpu,
    title: "830-Point Breadboard",
    description:
      "Full-size solderless breadboard with 830 tie points, supporting complex parallel and series circuit configurations. Compatible with standard 2.54mm pitch components.",
    badge: "Electronics",
  },
  {
    Icon: Droplets,
    title: "Shear-Thickening Fluid",
    description:
      "Non-Newtonian fluid that acts as a liquid at rest but solidifies under sudden pressure. Used in smart speed breakers to activate piezoelectric sensors when vehicles pass.",
    badge: "Physics",
  },
  {
    Icon: Radio,
    title: "Piezoelectric Sensors",
    description:
      "Generates electrical charge when mechanically stressed. Mounted beneath fluid speed breakers to convert pressure from passing vehicles into measurable electrical signals.",
    badge: "Engineering",
  },
];

function TechSpecsSection() {
  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 border border-yellow-500/30"
            style={{
              background: "oklch(0.88 0.17 95 / 0.1)",
              color: "oklch(0.88 0.17 95)",
            }}
          >
            Under the Hood
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Technical <span className="text-yellow">Specifications</span>
          </h2>
          <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
            Three core innovations that make VoltCity a real engineering
            experience, not just a toy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SPECS.map((spec, i) => (
            <motion.div
              key={spec.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid={`specs.item.${i + 1}`}
              className="group rounded-2xl p-7 card-border shadow-card hover:glow-yellow transition-all duration-300"
              style={{ background: "oklch(0.22 0.05 240)" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: "oklch(0.88 0.17 95 / 0.15)" }}
              >
                <spec.Icon className="w-6 h-6 text-yellow" />
              </div>
              <div
                className="inline-block px-2 py-0.5 rounded text-xs font-bold mb-3"
                style={{
                  background: "oklch(0.88 0.17 95 / 0.1)",
                  color: "oklch(0.88 0.17 95)",
                }}
              >
                {spec.badge}
              </div>
              <h3 className="text-lg font-bold text-foreground mb-3">
                {spec.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {spec.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="border-t mt-12"
      style={{
        borderColor: "oklch(0.5 0.06 225 / 0.18)",
        background: "oklch(0.14 0.04 241)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-yellow-500 flex items-center justify-center">
                <Zap className="w-5 h-5 text-navy-900" />
              </div>
              <span className="font-extrabold text-base text-foreground">
                Electro <span className="text-yellow">Architect</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Build | Create | Illuminate
              <br />
              The Smart City STEM Toy for the Next Generation of Engineers.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
              Navigation
            </p>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-ocid="footer.link"
                    className="text-sm text-muted-foreground hover:text-yellow transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Team info */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
              Team
            </p>
            <p className="text-sm text-foreground font-bold mb-1">
              Team Electro Architect
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              Team ID:{" "}
              <span className="font-mono text-yellow">TC26-GF-029</span>
            </p>
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-yellow-500/30"
              style={{
                background: "oklch(0.88 0.17 95 / 0.08)",
                color: "oklch(0.88 0.17 95)",
              }}
            >
              <Zap className="w-3.5 h-3.5" />
              VoltCity Project 2026
            </div>
          </div>
        </div>

        <div
          className="mt-10 pt-6 border-t flex flex-col sm:flex-row justify-between items-center gap-3"
          style={{ borderColor: "oklch(0.5 0.06 225 / 0.15)" }}
        >
          <p className="text-xs text-muted-foreground">
            © {year} Electro Architect — Team TC26-GF-029. All rights reserved.
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <GallerySection />
        <VideoSection />
        <ResourceSection />
        <TechSpecsSection />
      </main>
      <Footer />
    </div>
  );
}
