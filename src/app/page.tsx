"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Brain,
  Wrench,
  Server,
} from "lucide-react";
import { Header } from "./components/Header";
import { profile } from "@/data/resume";

type SectionId = "objective" | "about" | "experience-education" | "skills" | "projects" | "contact";

type ProjectId = "keypoint" | "yolo" | "medical";

const projects = [
  {
    id: "keypoint" as ProjectId,
    title: "Key Point Detection using Transfer Learning",
    subtitle: "Computer Vision · Stanford Dogs Dataset",
    description:
      "Built a model that localizes anatomical landmarks like eyes, nose, and joints on dog images by leveraging pretrained networks and adapting deep features to diverse breeds.",
    tech: ["Python", "TensorFlow", "Computer Vision", "Transfer Learning"],
    viewHref: "/projects/keypoint-detection",
    githubHref: "#",
  },
  {
    id: "yolo" as ProjectId,
    title: "Object Detection using YOLOv11",
    subtitle: "Real‑time Detection · Smart Travel",
    description:
      "Implemented YOLOv11 to detect travel‑related objects such as luggage, vehicles, and landmarks in real time, improving situational awareness for smart travel applications.",
    tech: ["Python", "YOLOv11", "OpenCV", "Real-time Detection"],
    viewHref: "/projects/yolo-object-detection",
    githubHref: "#",
  },
  {
    id: "medical" as ProjectId,
    title: "Medical Diagnosis using AI",
    subtitle: "Machine Learning · Web Application",
    description:
      "Developed a web‑based system that predicts diseases like diabetes, heart disease, Parkinson’s, lung cancer, and thyroid using machine learning models, offering fast and reliable decision support.",
    tech: ["Python", "React", "Node.js", "ML Models"],
    viewHref: "/projects/medical-diagnosis",
    githubHref: "#",
  },
];

const skillsByCategory = [
  {
    title: "Languages",
    icon: Code2,
    tags: ["Python", "JavaScript", "C", "Java", "SQL"],
  },
  {
    title: "Frontend",
    icon: Globe,
    tags: ["React.js", "HTML5", "CSS3"],
  },
  {
    title: "Backend",
    icon: Server,
    tags: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
  {
    title: "Tools",
    icon: Wrench,
    tags: ["Git", "GitHub", "VS Code", "Postman", "Vite"],
  },
  {
    title: "Gen AI & Other",
    icon: Brain,
    tags: ["LLMs"],
  },
];

const timelineItems = [
  {
    type: "experience" as const,
    dateRange: "2024 – Present",
    title: "AI & Full-Stack Projects",
    organization: "Self-driven & Academic",
    description:
      "Building hands-on projects in computer vision, deep learning, and full-stack web development.",
    bullets: [] as string[],
  },
  {
    type: "education" as const,
    dateRange: "2023 – 2027",
    title: "B.Tech – Computer Science & Engineering",
    organization: "Malla Reddy Engineering College for Women",
    grade: "GPA: 9.0",
    description:
      "Strong foundation in algorithms, data structures, and core computer science concepts.",
    bullets: [] as string[],
  },
  {
    type: "education" as const,
    dateRange: "2020 – 2022",
    title: "Intermediate – MPC",
    organization: "Sri Chaitanya Junior College",
    grade: "Score: 97%",
    description:
      "Focused on Mathematics, Physics, and Chemistry with strong analytical development.",
    bullets: [] as string[],
  },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionId>("about");
  const [activeProject, setActiveProject] = useState<ProjectId>("keypoint");

  return (
    <>
      {/* Shared HEADER / NAVBAR */}
      <Header />

      <main className="page pt-16">
        {/* 1️⃣ Hero — Minimal Academic Style */}
        <section
          id="hero"
          className="flex min-h-screen w-full flex-col items-center justify-center bg-[#fdf2f8] px-8 py-24 md:flex-row md:gap-16 md:px-16"
        >
          {/* LEFT: Circular profile image */}
          <div className="mb-10 md:mb-0 md:shrink-0">
            <img
              src="/profile.jpg"
              alt="Lingamgari Srujana portrait"
              className="h-[320px] w-[320px] rounded-full object-cover object-[center_20%] shadow-[0_20px_60px_rgba(0,0,0,0.12)] md:h-[400px] md:w-[400px]"
            />
          </div>

          {/* RIGHT: Name, subtitle, intro, circular buttons */}
          <div className="flex max-w-xl flex-col items-center text-center md:items-start md:text-left">
            <h1 className="text-3xl font-bold tracking-tight text-slate-800 md:text-4xl lg:text-5xl">
              Lingamgari Srujana
            </h1>
            <h2 className="mt-2 text-lg font-medium text-slate-600 md:text-xl">
              Software &amp; AI Engineer
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              I design and build intelligent experiences using AI, modern web
              technologies, and strong CS fundamentals. I enjoy turning complex
              problems into clear, elegant products.
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-6 md:justify-start">
              {[
                { label: "About", id: "about", bg: "bg-pink-100 hover:bg-pink-200" },
                { label: "Exp & Edu", id: "experience-education", bg: "bg-sky-100 hover:bg-sky-200" },
                { label: "Skills", id: "skills", bg: "bg-violet-100 hover:bg-violet-200" },
                { label: "Projects", id: "projects", bg: "bg-amber-100 hover:bg-amber-200" },
                { label: "Contact", id: "contact", bg: "bg-teal-100 hover:bg-teal-200" },
              ].map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => document.getElementById(b.id)?.scrollIntoView({ behavior: "smooth" })}
                  className={`flex h-16 w-16 items-center justify-center rounded-full text-sm font-semibold text-slate-700 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:h-20 md:w-20 ${b.bg}`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="flex flex-col bg-[#fdf2f8]">
          {/* 2️⃣ About Me */}
          <section
            id="about"
            className="flex min-h-screen w-full flex-col items-center justify-center px-8 py-[100px] md:px-12"
          >
            <div className="w-full max-w-4xl overflow-hidden rounded-[24px] bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-950 p-8 shadow-xl md:p-12">
              <div className="mx-auto max-w-2xl space-y-6 text-center">
                <h2 className="text-2xl font-bold tracking-tight text-slate-100 md:text-3xl">
                  About Me
                </h2>
                <p className="text-base leading-relaxed text-slate-200">
                  I&apos;m an aspiring software and AI engineer with a strong
                  foundation in{" "}
                  <span className="font-semibold text-white">Java, Python, and data structures</span>.
                  I enjoy designing systems that are both technically solid and
                  delightful to use.
                </p>
                <p className="text-base leading-relaxed text-slate-200">
                  My work spans{" "}
                  <span className="font-semibold text-white">computer vision, deep learning</span>,
                  and{" "}
                  <span className="font-semibold text-white">full‑stack web development</span>,
                  with a focus on building projects that feel like modern products
                  rather than simple demos.
                </p>
              </div>
            </div>
          </section>

          {/* 3️⃣ Experience & Education — Vertical Timeline */}
          <section
            id="experience-education"
            className="flex min-h-screen w-full flex-col items-center px-8 py-[100px] md:px-12"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mb-16 text-center text-2xl font-bold tracking-tight text-slate-800 md:text-3xl"
            >
              Experience &amp; Education
            </motion.h2>

            <div className="relative w-full max-w-3xl">
              {/* Vertical timeline line — left-aligned */}
              <div
                className="absolute left-[11px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-600 via-purple-600 to-indigo-700 md:left-[11px]"
                aria-hidden
              />

              <div className="flex flex-col gap-10">
                {timelineItems.map((item, idx) => (
                  <motion.article
                    key={`${item.type}-${idx}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.7, ease: "easeOut", delay: idx * 0.1 }}
                    className="relative flex gap-6 pl-10 md:pl-10"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-0 top-5 h-6 w-6 shrink-0 rounded-full border-4 border-[#fdf2f8] bg-gradient-to-br from-violet-600 to-purple-700 shadow-md" />

                    {/* Card */}
                    <div className="flex-1 overflow-hidden rounded-[20px] border border-white/10 bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-950 p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8">
                      <p className="text-sm font-semibold tracking-wide text-amber-300/95">
                        {item.dateRange}
                      </p>
                      <h3 className="mt-2 text-lg font-bold text-slate-100">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-300">
                        {item.organization}
                        {"grade" in item && item.grade ? (
                          <span className="text-amber-300/90"> · {item.grade}</span>
                        ) : null}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-200">
                        {item.description}
                      </p>
                      {item.bullets && item.bullets.length > 0 && (
                        <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-slate-300">
                          {item.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* 4️⃣ Skills Section */}
          <section
            id="skills"
            className="flex min-h-screen w-full flex-col items-center px-8 py-[100px] md:px-12"
          >
            <div className="flex w-full max-w-6xl flex-col items-center gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-4 text-center"
              >
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-800">
                  Skills
                </h2>
                <p className="mx-auto max-w-2xl text-base text-slate-600">
                  A diverse skillset ranging from low-level programming to modern
                  full-stack development and AI integration.
                </p>
              </motion.div>

              <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {skillsByCategory.map((category, idx) => {
                  const Icon = category.icon;
                  return (
                    <motion.div
                      key={category.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className="group flex h-full flex-col rounded-[20px] border border-white/10 bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-950 p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                    >
                      <div className="mb-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                        <Icon className="h-6 w-6 text-orange-300" />
                      </div>
                      <h3 className="mb-4 text-lg font-bold text-slate-100">
                        {category.title}
                      </h3>
                      <div className="mt-auto flex flex-wrap gap-2">
                        {category.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-slate-700/40 px-3 py-1 text-xs font-medium text-slate-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 5️⃣ Projects Section */}
          <section
            id="projects"
            className="flex min-h-screen w-full flex-col items-center justify-center px-8 py-[100px] md:px-12"
          >
            <div className="w-full max-w-6xl">
              <div className="mb-12 text-center">
                <h2 className="text-2xl font-bold tracking-tight text-slate-800 md:text-3xl">
                  Projects
                </h2>
                <p className="mt-2 text-sm text-slate-600">Featured Work</p>
              </div>
              <div className="grid gap-8 md:grid-cols-3">
                {projects.map((project, index) => (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex flex-col overflow-hidden rounded-[20px] border border-white/10 bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-950 p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  >
                    <h3 className="text-lg font-semibold text-slate-100">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-orange-300/90">
                      {project.subtitle}
                    </p>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech?.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-slate-700/50 px-2.5 py-0.5 text-xs text-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex gap-3">
                      <Link
                        href={project.viewHref}
                        className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-orange-400"
                      >
                        View Project
                      </Link>
                      <a
                        href={project.githubHref}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-white/40"
                      >
                        GitHub
                      </a>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* 6️⃣ Contact Section */}
          <section
            id="contact"
            className="flex min-h-screen w-full flex-col items-center justify-center px-8 py-[100px] md:px-12"
          >
            <div className="w-full max-w-3xl">
              <h2 className="mb-10 text-center text-2xl font-bold tracking-tight text-slate-800 md:text-3xl">
                Contact Me
              </h2>
              <div className="overflow-hidden rounded-[24px] bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-950 p-8 shadow-xl md:p-10">
                <div className="grid gap-10 md:grid-cols-[1fr_1fr]">
                  <form
                    className="space-y-4"
                    onSubmit={(e) => e.preventDefault()}
                  >
                    <div className="space-y-1">
                      <label htmlFor="name" className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-300">
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        className="w-full rounded-xl border border-slate-700/70 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none transition-all focus:border-orange-400 focus:ring-2 focus:ring-orange-500/40"
                        placeholder="Your name"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-300">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        className="w-full rounded-xl border border-slate-700/70 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none transition-all focus:border-orange-400 focus:ring-2 focus:ring-orange-500/40"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="message" className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-300">
                        Message
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={4}
                        className="w-full rounded-xl border border-slate-700/70 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none transition-all focus:border-orange-400 focus:ring-2 focus:ring-orange-500/40"
                        placeholder="Tell me about your idea or project..."
                      />
                    </div>
                    <button type="submit" className="btn-primary inline-flex items-center justify-center">
                      Send Message
                    </button>
                  </form>
                  <div className="space-y-4 text-sm text-slate-300">
                    <p>Prefer email or socials? You can also reach me directly via the links below.</p>
                    <div className="space-y-2">
                      <p>
                        <span className="font-semibold text-slate-100">Email:</span>{" "}
                        <a href={`mailto:${profile.email}`} className="text-orange-300 hover:underline">{profile.email}</a>
                      </p>
                      <p>
                        <span className="font-semibold text-slate-100">Location:</span>{" "}
                        3-33, Gajwel, Siddipet, Telangana
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost inline-flex items-center justify-center">
                        GitHub
                      </a>
                      <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost inline-flex items-center justify-center">
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
 }

