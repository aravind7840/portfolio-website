import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { FiArrowUp, FiDownload, FiExternalLink, FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import AnimatedBackground from "../components/AnimatedBackground";
import HeroVisual from "../components/HeroVisual";
import Preloader from "../components/Preloader";
import ProjectMockup from "../components/ProjectMockup";
import SectionHeader from "../components/SectionHeader";
import { fadeUp, scaleIn, staggerContainer } from "../animations/variants";
import { credentials, owner, projects, resumeText, skills, socials } from "../data/portfolio";
import { useTheme } from "../hooks/useTheme";
import Navbar from "../layouts/Navbar";

export default function PortfolioPage() {
  const { theme, toggleTheme } = useTheme();
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    document.title = `${owner.name} | Developer Portfolio`;
    const timeout = window.setTimeout(() => setLoading(false), 1000);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div className="min-h-screen text-slate-900 selection:bg-cyan-300 selection:text-slate-950 dark:text-white">
      <Preloader loading={loading} />
      <AnimatedBackground />
      <motion.div className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400" style={{ scaleX }} />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-16">
      <HeroVisual />
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl items-center px-5 py-24 sm:px-8">
        <motion.div
          className="max-w-4xl"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-[0.45em] text-cyan-300">
            Portfolio
          </motion.p>
          <motion.h1 variants={fadeUp} className="mt-6 text-5xl font-black uppercase tracking-[-0.05em] text-white sm:text-7xl lg:text-8xl">
            {owner.name}
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-5 max-w-3xl text-xl font-medium text-cyan-200/90 sm:text-2xl">
            {owner.headline}
          </motion.p>
          <motion.p variants={fadeUp} className="mt-4 max-w-3xl text-lg text-slate-300 sm:text-xl">
            {owner.subHeadline}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center rounded-full bg-cyan-300 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_36px_rgba(34,211,238,0.45)] transition hover:-translate-y-1 hover:bg-white"
            >
              Hire Me
              <FiSend className="ml-2 transition group-hover:translate-x-1" />
            </a>
            <a
              href={`data:text/plain;charset=utf-8,${encodeURIComponent(resumeText)}`}
              download="Renu-Aravind-R-Resume.txt"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:-translate-y-1 hover:border-cyan-300 hover:text-cyan-200"
            >
              <FiDownload className="mr-2" />
              Download Resume
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="About"
          title="A developer focused on useful, scalable digital products."
          description="I combine strong programming fundamentals with practical full stack development skills to build clean web applications and automation-friendly backend systems."
        />
        <motion.div
          className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="space-y-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            <p>
              I am Renu Aravind R, a BCA graduate from Chennai with a developer mindset shaped by Python, Java,
              React, Flask, Node.js, and MongoDB. I enjoy transforming ideas into responsive interfaces and dependable
              application workflows.
            </p>
            <p>
              My career objective is to join a growth-focused engineering team where I can contribute to production
              software, keep improving as a full stack developer, and build solutions that are simple, secure, and easy
              to use.
            </p>
          </motion.div>
          <motion.div variants={scaleIn} className="border-l border-cyan-300/30 pl-6 sm:pl-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Education</p>
            <h3 className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">Bachelor of Computer Applications</h3>
            <p className="mt-3 text-slate-600 dark:text-slate-300">Foundation in programming, databases, web development, software engineering, and cloud fundamentals.</p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-700 dark:text-slate-200">
              {['Full Stack Development', 'Backend APIs', 'Database Design', 'Cloud Basics'].map((item) => (
                <span key={item} className="border-b border-cyan-300/60 pb-1">{item}</span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Skills"
          title="Technical stack with practical development range."
          description="Progress indicators show relative confidence across languages, frameworks, databases, tools, and cloud fundamentals."
        />
        <motion.div
          className="grid gap-x-10 gap-y-7 md:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <motion.div key={skill.name} variants={fadeUp} className="group">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Icon className="text-xl text-cyan-400 transition group-hover:scale-110" />
                    <span className="font-medium text-slate-800 dark:text-slate-100">{skill.name}</span>
                  </div>
                  <span className="text-sm text-slate-500 dark:text-slate-400">{skill.level}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                  <motion.div
                    className={`h-full rounded-full bg-gradient-to-r ${skill.accent}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Projects"
          title="Project showcases built around real developer workflows."
          description="Each project highlights system thinking, responsive UI, database usage, and backend integration potential."
        />
        <motion.div
          className="grid gap-6 lg:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-[1.75rem] border border-slate-200/70 bg-white/70 shadow-2xl shadow-slate-200/60 backdrop-blur-xl transition dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/30"
            >
              <ProjectMockup project={project} />
              <div className="p-6 sm:p-7">
                <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">{project.title}</h3>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="rounded-full border border-cyan-300/30 px-3 py-1 text-xs font-medium text-cyan-600 dark:text-cyan-200">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={owner.github} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-500 dark:bg-white dark:text-slate-950">
                    <FaGithub className="mr-2" /> GitHub
                  </a>
                  <a href="#contact" className="inline-flex items-center rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-cyan-400 hover:text-cyan-500 dark:border-white/15 dark:text-white">
                    <FiExternalLink className="mr-2" /> Live Demo
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="Experience"
          title="Certifications and training aligned with modern software roles."
          description="A focused path across programming, cloud, database fundamentals, cybersecurity awareness, and data science basics."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={staggerContainer}
          className="relative border-l border-cyan-300/30 pl-7"
        >
          {credentials.map((item, index) => (
            <motion.div key={item} variants={fadeUp} className="relative pb-10 last:pb-0">
              <span className="absolute -left-[2.05rem] top-1 grid h-5 w-5 place-items-center rounded-full border border-cyan-300 bg-slate-950">
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
              </span>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-400">0{index + 1}</p>
              <h3 className="mt-2 text-xl font-semibold text-slate-950 dark:text-white">{item}</h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="bg-[#030712] px-5 py-16 sm:px-8 border-y border-white/10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <ContactBarItem icon={<FiMapPin />} label="Location" value={owner.location} />
          <ContactBarItem icon={<FiPhone />} label="Phone" value={owner.phone} href={`tel:${owner.phone.replace(/\s/g, "")}`} />
          <ContactBarItem icon={<FiMail />} label="Email" value={owner.email} href={`mailto:${owner.email}`} />
          <ContactBarItem icon={<FaGithub />} label="GitHub / Portfolio" value="aravind7840" href={owner.github} />
        </div>
      </div>
    </section>
  );
}

function ContactBarItem({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const content = (
    <div className="flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:text-left">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 text-xl text-cyan-400">
        {icon}
      </span>
      <div>
        <span className="block text-xs font-medium uppercase text-slate-400 tracking-wider">{label}</span>
        <span className="text-sm font-semibold text-white">{value}</span>
      </div>
    </div>
  );

  return href ? <a href={href} target="_blank" rel="noreferrer" className="transition hover:opacity-80">{content}</a> : content;
}



function Footer() {
  return (
    <footer className="border-t border-slate-200/70 px-5 py-8 dark:border-white/10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
        <p className="text-sm text-slate-600 dark:text-slate-400">Copyright 2026 {owner.name}. All rights reserved.</p>
        <div className="flex items-center gap-3">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-slate-300 text-slate-700 transition hover:-translate-y-1 hover:border-cyan-300 hover:text-cyan-500 dark:border-white/10 dark:text-slate-200">
                <Icon />
              </a>
            );
          })}
          <a href="#home" className="grid h-10 w-10 place-items-center rounded-full bg-cyan-300 text-slate-950 transition hover:-translate-y-1" aria-label="Back to top">
            <FiArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}