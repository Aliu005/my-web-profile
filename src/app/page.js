"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/*********************************
 * Intersection + Reveal + Counters
 *********************************/
function useInView(ref, { root = null, rootMargin = "0px", threshold = 0.2 } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setInView(true);
        });
      },
      { root, rootMargin, threshold }
    );
    observer.observe(node);
    return () => observer.unobserve(node);
  }, [ref, root, rootMargin, threshold]);
  return inView;
}

function Reveal({ children, className = "", threshold = 0.2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold });
  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out will-change-transform ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {children}
    </div>
  );
}

function CountUp({ to, duration = 1500, inView, className = "" }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const current = Math.floor(progress * to);
      setVal(current);
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, duration, inView]);
  return <span className={className}>{val.toLocaleString()}</span>;
}

function StatCard({ label, value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.5 });
  return (
    <div
      ref={ref}
      className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 backdrop-blur-md shadow-lg shadow-black/30 hover:shadow-black/50 transition-shadow"
    >
      <div className="text-4xl font-bold tracking-tight text-white">
        <CountUp to={value} inView={inView} />
        <span className="text-indigo-400">{suffix}</span>
      </div>
      <div className="mt-2 text-sm text-gray-300">{label}</div>
    </div>
  );
}

// Reusable section wrapper with scroll snap
function Section({ id, children, className = "" }) {
  return (
    <section
      id={id}
      className={`snap-start min-h-screen w-full flex items-center p-6 sm:p-10 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

/*********************************
 * Tech icons (Devicon + custom REST)
 *********************************/
const DEVICON = {
  JavaScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  Python:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  Java: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  "C++":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  React:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Next.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  Laravel:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
  "Node.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  TailwindCSS:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  Bootstrap:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  Figma:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
  TypeScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  GraphQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg",
};

function RestIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-6 w-6 text-cyan-300 ${className}`}
    >
      <path d="M8 5L3 12l5 7" />
      <path d="M16 5l5 7-5 7" />
      <path d="M12 6l-2 12" />
    </svg>
  );
}

function TechIcon({ name, className = "" }) {
  if (name === "REST APIs") return <RestIcon className={className} />;
  const url = DEVICON[name];
  if (url) {
    const extra = name === "Next.js" ? " invert" : "";
    return (
      <img
        src={url}
        alt={`${name} logo`}
        loading="lazy"
        className={`h-6 w-6 object-contain${extra} ${className}`}
      />
    );
  }
  return (
    <span className={`h-6 w-6 rounded bg-cyan-500/20 text-[10px] font-medium text-cyan-200 flex items-center justify-center ${className}`}>
      {name?.[0] || "?"}
    </span>
  );
}

/*********************************
 * Social icons
 *********************************/
const SOCIAL_ICON = {
  LinkedIn:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg",
  GitHub:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  X: "https://cdn.simpleicons.org/x/ffffff",
};

function SocialIcon({ name, className = "" }) {
  const url = SOCIAL_ICON[name];
  if (url) {
    const extra = name === "GitHub" ? " invert" : "";
    return (
      <img
        src={url}
        alt={`${name} icon`}
        loading="lazy"
        className={`h-4 w-4 object-contain${extra} ${className}`}
      />
    );
  }
  return <span className={`h-4 w-4 rounded bg-white/20 ${className}`} />;
}

/*********************************
 * Translations (EN / AR)
 *********************************/
const TR = {
  en: {
    available: "Available for freelance work",
    hi: "Hello, I'm",
    scroll: "Scroll",
    viewProjects: "View Projects",
    getInTouch: "Get in touch",
    skillsTitle: "Skills",
    skillsDesc:
      "Languages, frameworks, and tools I use to build reliable, scalable apps.",
    statsTitle: "Stats",
    statsDesc: "A quick snapshot of my work and impact.",
    statsCertificates: "Certificates Earned",
    statsProjects: "Projects Delivered",
    statsOSS: "Open Source Contributions",
    statsCommits: "Commits",
    projectsTitle: "Projects",
    projectsDesc:
      "A selection of projects showcasing full‑stack development, UI engineering, and performance work.",
    view: "View →",
    contactTitle: "Get in touch",
    contactDesc:
      "Want to collaborate or have a project in mind? Reach out and let's build something great.",
    name: "Name",
    email: "Email",
    message: "Message",
    sendMessage: "Send message",
    contactDetailsTitle: "Contact details",
    contactDetailsDesc: "Prefer email? Click below or connect on social.",
    responseTime: "Response time (hrs)",
    satisfaction: "Satisfaction",
    subjectPrefix: "Contact from",
  },
  ar: {
    available: "متاح للعمل الحر",
    hi: "مرحباً، أنا",
    scroll: "تمرير",
    viewProjects: "عرض المشاريع",
    getInTouch: "تواصل معي",
    skillsTitle: "المهارات",
    skillsDesc:
      "اللغات والأُطر والأدوات التي أستخدمها لبناء تطبيقات موثوقة وقابلة للتوسّع.",
    statsTitle: "الإحصائيات",
    statsDesc: "نظرة سريعة على عملي وتأثيري.",
    statsCertificates: "الشهادات المُحصّلة",
    statsProjects: "المشاريع المُنجزة",
    statsOSS: "مساهمات المصدر المفتوح",
    statsCommits: "عمليات الإيداع",
    projectsTitle: "المشاريع",
    projectsDesc:
      "مجموعة من الأعمال التي تُظهر تطوير الواجهة/الخلفية والهندسة وتجربة المستخدم.",
    view: "عرض →",
    contactTitle: "تواصل معي",
    contactDesc:
      "هل ترغب بالتعاون أو لديك فكرة مشروع؟ دعنا نبني شيئاً رائعاً.",
    name: "الاسم",
    email: "البريد الإلكتروني",
    message: "الرسالة",
    sendMessage: "إرسال الرسالة",
    contactDetailsTitle: "بيانات التواصل",
    contactDetailsDesc: "تفضّل البريد؟ انقر أدناه أو تواصل عبر الشبكات.",
    responseTime: "زمن الاستجابة (ساعات)",
    satisfaction: "معدل الرضا",
    subjectPrefix: "تواصل من",
  },
};

/*********************************
 * Page
 *********************************/
export default function Home() {
  const [lang, setLang] = useState("en");

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-gray-100 selection:bg-indigo-500/30 selection:text-white"
    >
      {/* Language Toggle */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setLang((l) => (l === "en" ? "ar" : "en"))}
          className="rounded-xl border border-white/15 bg-white/10 hover:bg-white/15 px-3 py-2 text-xs font-medium"
          aria-label="Toggle language"
        >
          {lang === "en" ? "AR" : "EN"}
        </button>
      </div>

      <main className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">
        {/* Hero / Intro */}
        <Section id="about" className="relative">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.18),transparent_60%)]" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Image */}
            <Reveal>
              <div className="relative mx-auto h-[320px] w-[320px] sm:h-[360px] sm:w-[360px] lg:h-[420px] lg:w-[420px]">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-cyan-500/20 blur-2xl" />
                <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-indigo-500/40 to-purple-500/40 opacity-60" />
                <div className="relative h-full w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50 bg-gray-900/60">
                  <Image
                    src="/profile-photo3.png"
                    alt="Profile photo"
                    fill
                    sizes="(max-width: 768px) 320px, (max-width: 1024px) 360px, 420px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </Reveal>

            {/* Text */}
            <Reveal>
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 border border-white/10 text-sm text-gray-300">
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  {TR[lang].available}
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
                  {TR[lang].hi} <br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">Ali Alahmed</span>
                </h1>
                <p className="text-base sm:text-lg text-gray-300/90 max-w-prose">
                  {lang === "ar"
                    ? "مطوّر واجهات أمامية أركّز على بناء تطبيقات ويب حديثة عالية الأداء بتجربة مستخدم ممتعة وكود نظيف."
                    : "A passionate software developer focused on building modern, performant web applications. I love crafting delightful user experiences with clean code, smooth animations, and thoughtful design."}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center rounded-xl bg-indigo-500/90 hover:bg-indigo-500 px-5 py-3 font-medium text-white shadow-lg shadow-indigo-900/40 transition-colors"
                  >
                    {TR[lang].viewProjects}
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-5 py-3 font-medium text-white/90 transition-colors"
                  >
                    {TR[lang].getInTouch}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Scroll hint */}
          <a
            href="#skills"
            className="group absolute bottom-6 left-1/2 -translate-x-1/2 inline-flex flex-col items-center text-gray-400 hover:text-gray-200"
          >
            <span className="text-xs uppercase tracking-widest">{TR[lang].scroll}</span>
            <span className="mt-1 h-8 w-px bg-gradient-to-b from-transparent via-gray-500 to-transparent animate-pulse" />
            <span className="mt-1 inline-block translate-y-0 group-hover:translate-y-1 transition-transform">↓</span>
          </a>
        </Section>

        {/* Skills */}
        <Section id="skills">
          <Reveal>
            <div className="mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold">{TR[lang].skillsTitle}</h2>
              <p className="mt-2 text-gray-300">{TR[lang].skillsDesc}</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "JavaScript",
              "Python",
              "Java",
              "C++",
              "React",
              "Next.js",
              "Laravel",
              "Node.js",
              "TailwindCSS",
              "Bootstrap",
              "Git",
              "REST APIs",
              "Figma",
            ].map((skill) => (
              <Reveal key={skill}>
                <div className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-md hover:bg-white/[0.06] transition-colors">
                  <TechIcon name={skill} />
                  <span className="text-sm text-gray-200">{skill}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Stats */}
        <Section id="stats">
          <Reveal>
            <div className="mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold">{TR[lang].statsTitle}</h2>
              <p className="mt-2 text-gray-300">{TR[lang].statsDesc}</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard label={TR[lang].statsCertificates} value={3} />
            <StatCard label={TR[lang].statsProjects} value={24} />
            <StatCard label={TR[lang].statsOSS} value={8} />
            <StatCard label={TR[lang].statsCommits} value={1500} />
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects">
          <Reveal>
            <div className="mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold">{TR[lang].projectsTitle}</h2>
              <p className="mt-2 text-gray-300">{TR[lang].projectsDesc}</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Reveal key={i}>
                <a
                  href="#"
                  className="group block rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.02] hover:to-white/[0.06] backdrop-blur-md shadow-lg shadow-black/30 hover:shadow-black/50 transition-all hover:-translate-y-0.5"
                >
                  <div className="h-40 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-cyan-500/20" />
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">Project {i}</h3>
                      <span className="text-xs text-gray-400 group-hover:text-gray-200 transition-colors">
                        {TR[lang].view}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-gray-300">
                      {lang === "ar"
                        ? "وصف موجز للمشروع والتقنيات المستخدمة."
                        : "Brief description of what this project does and the main technologies used."}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {[
                        "Next.js",
                        "React",
                        i % 2 ? "Node.js" : "TypeScript",
                        i % 3 ? "TailwindCSS" : "GraphQL",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 text-[11px] rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 text-gray-300"
                        >
                          <TechIcon name={tag} className="h-4 w-4" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact">
          <Reveal>
            <div className="mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold">{TR[lang].contactTitle}</h2>
              <p className="mt-2 text-gray-300">{TR[lang].contactDesc}</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Email form */}
            <Reveal>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md shadow-lg shadow-black/30">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.currentTarget;
                    const name = form.name.value;
                    const email = form.email.value;
                    const message = form.message.value;
                    const subject = encodeURIComponent(`${TR[lang].subjectPrefix} ${name}`);
                    const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);
                    window.location.href = `mailto:youremail@example.com?subject=${subject}&body=${body}`;
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="text-sm text-gray-300">{TR[lang].name}</label>
                    <input
                      name="name"
                      type="text"
                      required
                      className="mt-1 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-gray-100 placeholder:text-gray-500 outline-none focus:border-indigo-500/50"
                      placeholder={lang === "ar" ? "اسمك" : "Your name"}
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-300">{TR[lang].email}</label>
                    <input
                      name="email"
                      type="email"
                      required
                      className="mt-1 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-gray-100 placeholder:text-gray-500 outline-none focus:border-indigo-500/50"
                      placeholder={lang === "ar" ? "you@example.com" : "you@example.com"}
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-300">{TR[lang].message}</label>
                    <textarea
                      name="message"
                      rows={5}
                      required
                      className="mt-1 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-gray-100 placeholder:text-gray-500 outline-none focus:border-indigo-500/50"
                      placeholder={lang === "ar" ? "أخبرني عن مشروعك..." : "Tell me about your project..."}
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-xl bg-indigo-500/90 hover:bg-indigo-500 px-5 py-3 font-medium text-white shadow-lg shadow-indigo-900/40 transition-colors"
                  >
                    {TR[lang].sendMessage}
                  </button>
                </form>
              </div>
            </Reveal>

            {/* Details */}
            <Reveal>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md shadow-lg shadow-black/30">
                <h3 className="font-semibold">{TR[lang].contactDetailsTitle}</h3>
                <p className="mt-2 text-sm text-gray-300">{TR[lang].contactDetailsDesc}</p>
                <div className="mt-4 flex flex-col gap-3">
                  <a
                    href="mailto:youremail@example.com"
                    className="inline-flex items-center gap-2 text-indigo-300 hover:text-indigo-200"
                  >
                    <span>youremail@example.com</span>
                  </a>
                  <div className="flex items-center gap-4 text-sm text-gray-300">
                    <a href="#" className="inline-flex items-center gap-2 hover:text-white">
                      <SocialIcon name="LinkedIn" />
                      LinkedIn
                    </a>
                    <a href="#" className="inline-flex items-center gap-2 hover:text-white">
                      <SocialIcon name="GitHub" />
                      GitHub
                    </a>
                    <a href="#" className="inline-flex items-center gap-2 hover:text-white">
                      <SocialIcon name="X" />
                      X
                    </a>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <StatCard label={TR[lang].responseTime} value={24} suffix="" />
                  <StatCard label={TR[lang].satisfaction} value={98} suffix="%" />
                </div>
              </div>
            </Reveal>
          </div>
        </Section>
      </main>
    </div>
  );
}
