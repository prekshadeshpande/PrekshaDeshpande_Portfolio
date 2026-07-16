import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Code2,
  Server,
  Wrench,
  Palette,
  GraduationCap,
  Award,
  Sparkles,
  BookOpen,
  Music,
  Clock,
  Brain,
  Puzzle,
  ArrowRight,
  Send,
  Globe,
  Database,
} from "lucide-react";
import heroAvatar from "@/assets/hero-avatar.png";

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  muted = false,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <section id={id} className={muted ? "bg-surface py-24" : "py-24"}>
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="mb-14 text-center"
        >
          {eyebrow && (
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
              {eyebrow}
            </span>
          )}
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              {subtitle}
            </p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border/60 bg-background/70 py-3 backdrop-blur-xl"
          : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <a href="#home" className="flex items-center gap-2 font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
            P
          </span>
          <span className="hidden sm:inline">Preksha</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden rounded-full bg-gradient-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.03] md:inline-flex"
        >
          Hire me
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-border md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-3 max-w-6xl px-6 md:hidden">
          <div className="rounded-2xl border border-border bg-background p-3 shadow-elegant">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 text-sm font-medium text-foreground hover:bg-muted"
              >
                {n.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const roles = ["BCA Final Year Student", "MERN Stack Developer", "Full Stack Web Developer"];
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-gradient-hero" />
      <div className="pointer-events-none absolute -left-20 top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute right-0 top-64 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-blob [animation-delay:4s]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        <motion.div initial="hidden" animate="show" variants={fadeUp}>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
            Available for opportunities
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Hi, I'm <span className="text-gradient">Preksha Deshpande</span>
          </h1>
          <div className="mt-4 flex flex-wrap gap-2">
            {roles.map((r) => (
              <span
                key={r}
                className="rounded-full border border-border bg-background/70 px-3 py-1 text-sm text-muted-foreground backdrop-blur"
              >
                {r}
              </span>
            ))}
          </div>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Passionate MERN Stack developer with strong knowledge of React.js, Node.js,
            Express.js and MongoDB. I enjoy building responsive web applications and
            solving real-world problems through clean, efficient code.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:scale-[1.03]"
            >
              View Projects <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto"
        >
          <div className="absolute inset-0 -z-10 rounded-full bg-gradient-primary opacity-20 blur-3xl" />
          <div className="relative rounded-[2rem] border border-border bg-background/60 p-4 shadow-elegant backdrop-blur animate-float">
            <img
              src={heroAvatar}
              alt="Preksha Deshpande avatar"
              width={1024}
              height={1024}
              className="h-72 w-72 object-contain sm:h-80 sm:w-80"
            />
          </div>
          <div className="absolute -left-6 top-8 rounded-2xl border border-border bg-background/80 px-4 py-2 shadow-card backdrop-blur">
            <div className="text-xs text-muted-foreground">CGPA</div>
            <div className="text-lg font-bold">7.62 / 10</div>
          </div>
          <div className="absolute -right-4 bottom-8 rounded-2xl border border-border bg-background/80 px-4 py-2 shadow-card backdrop-blur">
            <div className="text-xs text-muted-foreground">Stack</div>
            <div className="text-lg font-bold text-primary">MERN</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const points = [
    "BCA Final Year student with a strong foundation in MERN Stack Development.",
    "Passionate about building scalable, user-friendly web applications.",
    "Strong problem-solving skills honed through projects and hackathons.",
    "Focused on becoming a well-rounded Full Stack Developer.",
  ];
  return (
    <Section id="about" eyebrow="About" title="A little about me" muted>
      <div className="grid gap-8 md:grid-cols-2">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-3xl border border-border bg-background p-8 shadow-card">
          <h3 className="text-xl font-semibold">Bridging code and creativity</h3>
          <p className="mt-4 text-muted-foreground">
            I love turning ideas into polished, responsive products. My focus is on
            writing clean, maintainable code and building experiences that feel fast
            and intuitive.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-4">
            {[
              { k: "7.62", v: "CGPA" },
              { k: "2", v: "Projects" },
              { k: "2", v: "Certs" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl bg-muted p-4 text-center">
                <div className="text-2xl font-bold text-primary">{s.k}</div>
                <div className="text-xs text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.ul variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-4">
          {points.map((p, i) => (
            <li
              key={i}
              className="flex items-start gap-4 rounded-2xl border border-border bg-background p-5 shadow-card transition-transform hover:-translate-y-0.5"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                <Sparkles size={16} />
              </span>
              <p className="text-foreground">{p}</p>
            </li>
          ))}
        </motion.ul>
      </div>
    </Section>
  );
}

const SKILL_GROUPS = [
  {
    title: "Languages",
    icon: Code2,
    items: ["JavaScript", "Python", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    icon: Palette,
    items: ["React.js", "Vite", "Tailwind CSS", "Redux"],
  },
  {
    title: "Backend",
    icon: Server,
    items: ["Node.js", "Express.js", "MongoDB", "MySQL"],
  },
  {
    title: "Tools",
    icon: Wrench,
    items: ["Git", "GitHub"],
  },
];

function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Technical toolkit"
      subtitle="Technologies I use to design, build and ship modern web applications."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((g, i) => {
          const Icon = g.icon;
          return (
            <motion.div
              key={g.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group rounded-3xl border border-border bg-background p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground transition-transform group-hover:scale-110">
                <Icon size={22} />
              </div>
              <h3 className="text-lg font-semibold">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

const EDU = [
  {
    degree: "Bachelor of Computer Applications",
    school: "Acropolis Institute of Technology, Indore",
    period: "2024 – 2027",
    score: "CGPA: 7.62 / 10",
  },
  {
    degree: "Class XII (PCM)",
    school: "Sandipani School",
    period: "2023 – 2024",
    score: "62%",
  },
  {
    degree: "Class X",
    school: "Sandipani School",
    period: "2021 – 2022",
    score: "70%",
  },
];

function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic journey" muted>
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-0 h-full w-px bg-border sm:left-1/2" />
        <div className="space-y-10">
          {EDU.map((e, i) => (
            <motion.div
              key={e.degree}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className={`relative flex flex-col gap-4 sm:flex-row ${
                i % 2 === 0 ? "sm:flex-row-reverse" : ""
              }`}
            >
              <div className="absolute left-4 top-3 grid h-3 w-3 -translate-x-1/2 place-items-center rounded-full bg-primary ring-4 ring-background sm:left-1/2" />
              <div className="hidden flex-1 sm:block" />
              <div className="ml-12 flex-1 sm:ml-0 sm:px-6">
                <div className="rounded-2xl border border-border bg-background p-6 shadow-card transition-transform hover:-translate-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
                    <GraduationCap size={14} /> {e.period}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold">{e.degree}</h3>
                  <p className="text-sm text-muted-foreground">{e.school}</p>
                  <div className="mt-3 inline-block rounded-full bg-muted px-3 py-1 text-xs font-medium">
                    {e.score}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

const PROJECTS = [
  {
    name: "MysticJewel — E-Commerce Platform",
    tech: ["React.js", "Vite", "Tailwind CSS"],
    github: "https://github.com/prekshadeshpande/Jwell-online",
    features: [
      "Production-ready e-commerce frontend",
      "Product catalog, cart & wishlist",
      "Advanced filtering & smart search with autocomplete",
      "Responsive mobile-first design",
      "Admin dashboard with CRUD & order management",
      "Route-based lazy loading & skeleton loaders",
    ],
    icon: Globe,
    gradient: "from-blue-500/20 to-indigo-500/20",
  },
  {
    name: "Hotel Management System",
    tech: ["PHP", "MySQL", "JavaScript", "HTML/CSS"],
    github: "https://github.com/prekshadeshpande/Hotel-Management",
    features: [
      "Room booking with authentication",
      "Staff management & payments",
      "Customer reviews",
      "Admin dashboard & housekeeping module",
      "AJAX-based booking UI",
    ],
    icon: Database,
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
];

function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      subtitle="A few projects I've enjoyed designing, building and shipping."
    >
      <div className="grid gap-8 md:grid-cols-2">
        {PROJECTS.map((p, i) => {
          const Icon = p.icon;
          return (
            <motion.article
              key={p.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group overflow-hidden rounded-3xl border border-border bg-background shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant"
            >
              <div
                className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${p.gradient}`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,white,transparent_70%)] opacity-30" />
                <div className="relative grid h-20 w-20 place-items-center rounded-2xl bg-background/80 shadow-elegant backdrop-blur transition-transform group-hover:scale-110">
                  <Icon size={36} className="text-primary" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex gap-3">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
                  >
                    <Github size={14} /> GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}

function Certifications() {
  const certs = [
    { name: "MERN Stack Development", provider: "Coursera" },
    { name: "Full Stack Web Development", provider: "Udemy" },
  ];
  return (
    <Section id="certifications" eyebrow="Certifications" title="Continuous learning" muted>
      <div className="grid gap-6 sm:grid-cols-2">
        {certs.map((c) => (
          <motion.div
            key={c.name}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex items-center gap-4 rounded-2xl border border-border bg-background p-6 shadow-card transition-transform hover:-translate-y-1"
          >
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground">
              <Award size={22} />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-lg font-semibold">{c.name}</h3>
              <p className="text-sm text-muted-foreground">{c.provider}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Achievements() {
  const strengths = [
    { icon: Clock, label: "Time Management" },
    { icon: Brain, label: "Quick Learner" },
    { icon: Puzzle, label: "Problem Solving" },
  ];
  const hobbies = [
    { icon: Music, label: "Singing" },
    { icon: BookOpen, label: "Reading Technology Books & Articles" },
  ];
  return (
    <Section id="achievements" eyebrow="Highlights" title="Strengths & interests">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-border bg-background p-6 shadow-card">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Strengths</h3>
          <div className="grid grid-cols-3 gap-3">
            {strengths.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="rounded-2xl bg-muted p-4 text-center transition-transform hover:-translate-y-1"
                >
                  <Icon className="mx-auto text-primary" size={22} />
                  <div className="mt-2 text-xs font-medium">{s.label}</div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-background p-6 shadow-card">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Hobbies</h3>
          <div className="grid grid-cols-2 gap-3">
            {hobbies.map((h) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.label}
                  className="flex items-center gap-3 rounded-2xl bg-muted p-4 transition-transform hover:-translate-y-1"
                >
                  <Icon className="text-primary" size={20} />
                  <div className="text-sm font-medium">{h.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  const [state, setState] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something together"
      subtitle="Have an opportunity, project, or just want to say hi? I'd love to hear from you."
      muted
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-3xl border border-border bg-background p-8 shadow-card">
          <h3 className="text-xl font-semibold">Get in touch</h3>
          <p className="mt-2 text-sm text-muted-foreground">Based in Indore, available worldwide.</p>
          <ul className="mt-6 space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-muted"><MapPin size={16} className="text-primary" /></span>
              Indore, India
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-muted"><Mail size={16} className="text-primary" /></span>
              <a href="mailto:prekshadeshpande877@gmail.com" className="hover:text-primary">prekshadeshpande877@gmail.com</a>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-muted"><Phone size={16} className="text-primary" /></span>
              <a href="tel:+919302922410" className="hover:text-primary">+91-9302922410</a>
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            <a href="https://github.com/prekshadeshpande" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-xl border border-border transition-colors hover:bg-muted"><Github size={16} /></a>
            <a href="https://www.linkedin.com/in/preksha-deshpande-a0b7503ab/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-xl border border-border transition-colors hover:bg-muted"><Linkedin size={16} /></a>
            <a href="mailto:prekshadeshpande877@gmail.com" className="grid h-10 w-10 place-items-center rounded-xl border border-border transition-colors hover:bg-muted"><Mail size={16} /></a>
          </div>
        </motion.div>

        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            setState({ name: "", email: "", subject: "", message: "" });
            setTimeout(() => setSent(false), 3500);
          }}
          className="rounded-3xl border border-border bg-background p-8 shadow-card"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm">
              <span className="font-medium">Name</span>
              <input
                required
                value={state.name}
                onChange={(e) => setState({ ...state, name: e.target.value })}
                className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                placeholder="Your name"
              />
            </label>
            <label className="text-sm">
              <span className="font-medium">Email</span>
              <input
                required
                type="email"
                value={state.email}
                onChange={(e) => setState({ ...state, email: e.target.value })}
                className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                placeholder="you@example.com"
              />
            </label>
          </div>
          <label className="mt-4 block text-sm">
            <span className="font-medium">Subject</span>
            <input
              required
              value={state.subject}
              onChange={(e) => setState({ ...state, subject: e.target.value })}
              className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="What's this about?"
            />
          </label>
          <label className="mt-4 block text-sm">
            <span className="font-medium">Message</span>
            <textarea
              required
              rows={5}
              value={state.message}
              onChange={(e) => setState({ ...state, message: e.target.value })}
              className="mt-1 w-full resize-none rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="Tell me about your idea..."
            />
          </label>
          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:scale-[1.02]"
          >
            <Send size={16} /> {sent ? "Sent — thanks!" : "Send message"}
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © 2026 Preksha Deshpande. Built with React + Tailwind CSS.
        </p>
        <div className="flex gap-3">
          <a href="https://github.com/prekshadeshpande" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-9 w-9 place-items-center rounded-lg border border-border transition-colors hover:bg-muted"><Github size={16} /></a>
          <a href="https://www.linkedin.com/in/preksha-deshpande-a0b7503ab/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-lg border border-border transition-colors hover:bg-muted"><Linkedin size={16} /></a>
          <a href="mailto:prekshadeshpande877@gmail.com" className="grid h-9 w-9 place-items-center rounded-lg border border-border transition-colors hover:bg-muted"><Mail size={16} /></a>
        </div>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}