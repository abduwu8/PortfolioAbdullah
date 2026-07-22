import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { blogs } from '../data/blogs'
import linked from '../assets/linked.png'
import { FiGithub } from 'react-icons/fi'
import CardSwap, { Card } from '../components/CardFlip'
import jsLogo from '../assets/Logos/js.png'
import javaLogo from '../assets/Logos/java.png'
import tsLogo from '../assets/Logos/ts.png'
import pythonLogo from '../assets/Logos/py.png'
import reactLogo from '../assets/Logos/react.png'
import nodeLogo from '../assets/Logos/node.png'
import nextLogo from '../assets/Logos/next.png'
import mongoLogo from '../assets/Logos/mongo.png'
import awsLogo from '../assets/Logos/aws.png'
import firebaseLogo from '../assets/Logos/firebase.png'
import gitLogo from '../assets/Logos/git.png'
import githubLogo from '../assets/Logos/github.png'
import emailIcon from '../assets/Logos/email.png'
import twitterIcon from '../assets/Logos/twitter.png'
import githubIcon from '../assets/Logos/github.png'
import linkedinIcon from '../assets/Logos/linkedin.png'
import peerlistIcon from '../assets/Logos/donation.png'
import fladdraLogo from '../assets/Logos/fladdralogo.jfif'
import jioLogo from '../assets/Logos/Reliance_Jio.png'
import oviverseLogo from '../assets/Logos/oviverse.png'
import invoxusPreview from '../assets/Logos/invoxus.png'
import resumePdf from '../ResumeATS.pdf'
import recommendationTwoPdf from '../Recommendation2.pdf'
import recommendationJoodeiPdf from '../Recommendation Joodei.pdf'

const sectionVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

const listVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
}

const recommendationLetters = [
  {
    name: 'Uz Consulting International, Turkey',
    role: 'Baris UZ',
    org: 'Letter',
    href: recommendationTwoPdf,
  },
  {
    name: 'Joodei Consultancy, Saudi Arabia',
    role: 'Javed Ahmad Shah',
    org: 'Letter',
    href: recommendationJoodeiPdf,
  },
]

const projects = [
  {
    title: 'Invoxus',
    desc: 'Invoxus is an AI-powered email assistant that helps you process mail in minutes, prioritize important messages with concise summaries, draft replies in your tone, and safely clear clutter',
    href: 'https://invoxus.email/',
    repo: 'https://github.com/abduwu8/invoxus',
    preview: invoxusPreview,
  },
  {
    title: 'Automation Pipeline',
    desc: 'An automated workflow that captures user session files, packages them, and publishes them to isolated Git branches for version-controlled storage and collaboration.',
    href: 'https://github.com/abduwu8/Automation-Pipeline',
    repo: 'https://github.com/abduwu8/Automation-Pipeline',
    preview: githubLogo,
  },
]

const Home = () => {
  const [expandedProjects, setExpandedProjects] = useState({})

  const toggleProjectDescription = (title) => {
    setExpandedProjects((prev) => ({
      ...prev,
      [title]: !prev[title],
    }))
  }

  return (
    <main className="relative min-h-screen w-full bg-p-bg text-p-text">
      {/* UI guide lines (light white) */}
      <div className="relative mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center pt-14 sm:pt-20">
        {/* UI guide lines (light white) - align to container on mobile, full width on larger screens */}
        <div className="pointer-events-none absolute top-[78px] left-0 right-0 z-10 h-px bg-p-line sm:left-1/2 sm:right-auto sm:w-screen sm:-translate-x-1/2" />
        <div className="pointer-events-none absolute top-[152px] left-0 right-0 z-10 h-px bg-p-line sm:left-1/2 sm:right-auto sm:w-screen sm:-translate-x-1/2" />
        {/* Vertical guide lines bound to container edges (mobile-safe) */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-px bg-p-line" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-px bg-p-line" />
        <section className="w-full">
          <div className="w-full px-6">
              <motion.div
                initial="hidden"
                animate="show"
                variants={sectionVariants}
                className="mt-6 flex items-start gap-5 sm:mt-0"
              >
            <a
              href="https://www.linkedin.com/in/abdullahkhannn/"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-1 h-16 w-16 shrink-0 overflow-hidden rounded-full ring-1 ring-p-ring"
              aria-label="Open LinkedIn profile"
            >
              <img
                src={linked}
                alt="Profile"
                className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-110"
              />
            </a>

            <div className="min-w-0">
              <motion.h1
                whileHover={{ x: 4 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                className="font-mono text-3xl font-bold tracking-wide text-p-text sm:text-4xl"
              >
                abdullah 
              </motion.h1>
              <a
                href="https://twitter.com/abduwu08"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-mono text-sm text-p-muted hover:text-p-text"
              >
                @abduwu08
              </a>
            </div>
          </motion.div>

          {/* Intro text */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            variants={listVariants}
            className="mt-8 space-y-5 text-[15px] leading-7 text-p-text sm:text-base"
          >
            <p>
              I&apos;m <span className="text-p-text">Abdullah</span>, a 20yo
              developer. I love to contribute to open source and building{' '}
              <span className="font-semibold text-p-text"></span>{' '}
              random projects.
            </p>
            <p>
            I geek out on{' '}
              <span className="font-semibold text-p-text">
              software development &amp; AI/ML experiments
              </span>
              . Front-end flair? Backend brains? Got both.{' '}
              <span className="font-semibold text-p-text">
              And of course,  research work!
              </span>
            </p>
            <p>
            When code's on pause (rare, I know) , I'm usually exploring new tech stacks, reading programming books and blogs, sharpening interview skills, or building projects for fun and open source.
            </p>
            
          </motion.div>

          {/* CV section */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
            className="mt-10"
          >
            <p className="text-center text-xs uppercase tracking-[0.2em] text-p-text">Curriculum Vitae</p>
            <div className="relative mx-auto mt-5 flex h-[390px] w-full max-w-xs items-center justify-center overflow-hidden">
              <CardSwap
                width={250}
                height={320}
                cardDistance={20}
                verticalDistance={12}
                delay={4200}
                pauseOnHover
                skewAmount={1}
                easing="smooth"
                containerClassName="!left-1/2 !top-1/2 !right-auto !bottom-auto !-translate-x-1/2 !-translate-y-1/2 !origin-center !scale-100"
              >
                <Card customClass="bg-p-bg-elevated border-p-border p-3">
                  <div className="h-full w-full overflow-hidden rounded-lg border border-p-border bg-p-surface">
                    <iframe
                      src={`${resumePdf}#toolbar=0&navpanes=0&scrollbar=0&page=1`}
                      title="CV preview"
                      className="h-full w-full"
                    />
                  </div>
                  <a
                    href={resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex text-xs text-p-text transition-colors hover:text-p-text"
                  >
                    Open CV
                  </a>
                </Card>
                <Card customClass="bg-p-bg-elevated border-p-border p-4">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-p-text">Resume / CV </p>
                      <h3 className="mt-2 text-lg text-p-text">Career Snapshot</h3>
                      <p className="mt-3 text-sm leading-6 text-p-text">
                        A quick walkthrough of my internships, impactful builds, technical stack, and the work I care about.
                      </p>
                    </div>
                    <a
                      href={resumePdf}
                      download="abdullah-resume.pdf"
                      className="inline-flex w-fit rounded-md border border-p-border px-3 py-1.5 text-xs text-p-text transition-colors hover:border-p-border-strong hover:text-p-text"
                    >
                      Download CV
                    </a>
                  </div>
                </Card>
              </CardSwap>
            </div>
          </motion.div>

          {/* Divider */}
          <div className="mt-8 h-px w-full bg-transparent" />

          {/* Social links */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
            className="mt-6 space-y-4"
          >
            <p className="text-center text-sm text-p-muted">
            Find me around the <span className="text-p-text">web</span>
            </p>
            <div className="flex flex-wrap items-center justify-center gap-5">
              <motion.a whileHover={{ y: -3, scale: 1.08 }} whileTap={{ scale: 0.95 }} href="mailto:abdullahabdukhan@gmail.com" aria-label="Email" title="Email">
                <img src={emailIcon} alt="" className="mono-icon h-7 w-7 opacity-80 transition-opacity hover:opacity-100" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                href="https://twitter.com/abduwu08"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                title="Twitter"
              >
                <img src={twitterIcon} alt="" className="mono-icon h-7 w-7 opacity-80 transition-opacity hover:opacity-100" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/abduwu8"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <img src={githubIcon} alt="" className="mono-icon h-7 w-7 opacity-80 transition-opacity hover:opacity-100" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.linkedin.com/in/abdullahkhannn/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <img src={linkedinIcon} alt="" className="mono-icon h-7 w-7 opacity-80 transition-opacity hover:opacity-100" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                href="https://buymeacoffee.com/abduwu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Peerlist"
                title="Donate"
              >
                <img src={peerlistIcon} alt="" className="mono-icon h-7 w-7 opacity-80 transition-opacity hover:opacity-100" />
              </motion.a>
            </div>
          </motion.div>

          {/* Skills section */}
          <div className="pointer-events-none mt-6 mb-12 h-px w-full bg-p-line sm:relative sm:left-1/2 sm:w-screen sm:-translate-x-1/2" />
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionVariants}
            className="mt-10 space-y-8"
          >
            <div>
              <h2 className=" text-xl tracking-[0.3em] text-p-text">
                Skills
                <span className="ml-3 text-xs font-normal tracking-normal text-p-text">

                </span>
              </h2>
              <p className="mt-3 text-sm leading-6 text-p-muted">
                These are the technologies I&apos;ve learned and worked with. This list is constantly
                evolving as I continue to learn and grow as a developer.
              </p>
            </div>

            {/* Languages */}
            <div className="space-y-3">
              <p className="font-mono text-sm text-p-text">Languages</p>
              <motion.div variants={listVariants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="flex flex-wrap items-center gap-4">
                {[
                  { name: 'JavaScript', src: jsLogo },
                  { name: 'Java', src: javaLogo },
                  { name: 'TypeScript', src: tsLogo },
                  { name: 'Python', src: pythonLogo },
                ].map((lang) => (
                  <motion.div
                    key={lang.name}
                    variants={itemVariants}
                    whileHover={{ y: -3 }}
                    className="group flex flex-col items-center gap-1"
                  >
                    <img
                      src={lang.src}
                      alt={lang.name}
                      className="mono-icon h-12 w-12 object-contain"
                    />
                    <span className="text-xs text-p-muted opacity-0 transition-opacity group-hover:opacity-100">
                      {lang.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Technologies */}
            <div className="space-y-3">
              <p className="font-mono text-sm text-p-text">Technologies</p>
              <motion.div variants={listVariants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="flex flex-wrap items-center gap-4">
                {[
                  { name: 'React', src: reactLogo },
                  { name: 'Node.js', src: nodeLogo },
                  { name: 'Next.js', src: nextLogo },
                  { name: 'MongoDB', src: mongoLogo },
                ].map((tech) => (
                  <motion.div
                    key={tech.name}
                    variants={itemVariants}
                    whileHover={{ y: -3 }}
                    className="group flex flex-col items-center gap-1"
                  >
                    <img
                      src={tech.src}
                      alt={tech.name}
                      className="mono-icon h-12 w-12 object-contain"
                    />
                    <span className="text-xs text-p-muted opacity-0 transition-opacity group-hover:opacity-100">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Other skills */}
            <div className="space-y-3">
              <p className="font-mono text-sm text-p-text">Other skills</p>
              <motion.div variants={listVariants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="flex flex-wrap items-center gap-4">
                {[
                  { name: 'AWS', src: awsLogo },
                  { name: 'Firebase', src: firebaseLogo },
                  { name: 'Git', src: gitLogo },
                  { name: 'GitHub', src: githubLogo },
                ].map((tool) => (
                  <motion.div
                    key={tool.name}
                    variants={itemVariants}
                    whileHover={{ y: -3 }}
                    className="group flex flex-col items-center gap-1"
                  >
                    <img
                      src={tool.src}
                      alt={tool.name}
                      className="mono-icon h-12 w-12 object-contain"
                    />
                    <span className="text-xs text-p-muted opacity-0 transition-opacity group-hover:opacity-100">
                      {tool.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Section separator (full width) */}
          <div className="pointer-events-none mt-12 h-px w-full bg-p-line sm:relative sm:left-1/2 sm:w-screen sm:-translate-x-1/2" />

          {/* Work section */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionVariants}
            className="mt-12"
          >
            <div className="flex items-baseline gap-4">
              <h2 className=" text-xl tracking-[0.25em] text-p-text">Work Experience</h2>
              <p className=" text-xs text-p-text"></p>
            </div>

            <div className="mt-6">
              <div className="flex flex-col gap-4 pb-8 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#0A2885] ring-1 ring-p-ring sm:h-12 sm:w-12">
                    <img
                      src={jioLogo}
                      alt="Jio, Reliance"
                      className="h-full w-full scale-[1.12] object-cover object-center"
                    />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className=" text-sm font-semibold text-p-text">
                        Jio, Reliance
                      </p>
                    </div>
                    <p className="mt-1 text-sm text-p-text">Software Engineer Intern</p>

                    <ul className="mt-4 space-y-2 text-sm leading-6 text-p-text">
                      <li className="flex gap-2">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-p-dot" />
                        Worked with Go (Golang) on Jio engineering projects, building and extending backend services.
                      </li>
                      <li className="flex gap-2">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-p-dot" />
                        Contributed to production codebases alongside platform teams across internal Jio initiatives.
                      </li>
                      <li className="flex gap-2">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-p-dot" />
                        Shipped features and fixes in a fast-paced onsite environment with cross-functional collaboration.
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="shrink-0 text-left sm:text-right">
                  <p className="font-mono text-sm text-p-text">May 2026 - August 2026</p>
                  <p className="mt-1 text-xs text-p-text">Onsite / Navi Mumbai</p>
                </div>
              </div>

              <div className="pointer-events-none mb-8 h-px w-full bg-p-line sm:relative sm:left-1/2 sm:w-screen sm:-translate-x-1/2" />

              <div className="mt-8 flex flex-col gap-4 pb-8 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-p-surface p-1 ring-1 ring-p-ring sm:h-12 sm:w-12 sm:p-0">
                    <img src={fladdraLogo} alt="Fladdra Tech." className="h-full w-full object-contain" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className=" text-sm font-semibold text-p-text">
                        Fladdra Tech.
                      </p>
                      
                    </div>
                    <p className="mt-1 text-sm text-p-text">Software Development (Intern)</p>

                    <ul className="mt-4 space-y-2 text-sm leading-6 text-p-text">
                      <li className="flex gap-2">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-p-dot" />
                        Built a returns management platform: React Native app, React admin dashboard, Django + PostgreSQL backend.
                      </li>
                      <li className="flex gap-2">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-p-dot" />
                        Implemented Oracle EBS sync and a multi-tenant architecture for multiple business units.
                      </li>
                      <li className="flex gap-2">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-p-dot" />
                        Automated approvals + notifications to reduce manual work and speed up turnaround.
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="shrink-0 text-left sm:text-right">
                  <p className="font-mono text-sm text-p-text">June 2025 - August 2025</p>
                  <p className="mt-1 text-xs text-p-text">Remote / Pune</p>
                </div>
              </div>

              <div className="pointer-events-none mb-8 h-px w-full bg-p-line sm:relative sm:left-1/2 sm:w-screen sm:-translate-x-1/2" />

              <div className="mt-8 flex flex-col gap-4 pb-8 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-p-surface p-1 ring-1 ring-p-ring sm:h-12 sm:w-12 sm:p-0">
                    <img src={oviverseLogo} alt="OviVerse Pvt Ltd." className="h-full w-full object-contain" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className=" text-sm font-semibold text-p-text">
                        OviVerse Pvt Ltd.
                      </p>
                    </div>
                    <p className="mt-1 text-sm text-p-text">Full-Stack Developer (Intern)</p>

                    <ul className="mt-4 space-y-2 text-sm leading-6 text-p-text">
                      <li className="flex gap-2">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-p-dot" />
                        Built and optimized RESTful APIs to improve performance and data flow.
                      </li>
                      <li className="flex gap-2">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-p-dot" />
                        Shipped responsive React.js UIs with secure, efficient Node.js backend services.
                      </li>
                      <li className="flex gap-2">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-p-dot" />
                        Partnered across teams to align features with user needs and business goals.
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="shrink-0 text-left sm:text-right">
                  <p className="font-mono text-sm text-p-text">February 2025 - April 2025</p>
                  <p className="mt-1 text-xs text-p-text">Remote / Manipur</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Section separator (full width) */}
          <div className="pointer-events-none mt-2 h-px w-full bg-p-line sm:relative sm:left-1/2 sm:w-screen sm:-translate-x-1/2" />

          {/* Testimonials / References section */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionVariants}
            className="mt-12"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-p-text">Social proof</p>
              <h2 className="mt-2 text-xl tracking-[0.12em] text-p-text">Testimonials & References</h2>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-p-muted">
              A couple of recommendations from people I&apos;ve worked with closely.
            </p>

            <motion.div
              variants={listVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-6 divide-y divide-p-border"
            >
              {recommendationLetters.map((letter) => (
                <motion.div
                  key={letter.name}
                  variants={itemVariants}
                  className="py-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-medium text-p-text">{letter.name}</p>
                    <span className="text-xs text-p-text">{letter.period}</span>
                  </div>
                  <p className="mt-1 text-xs text-p-muted">{letter.role}</p>

                  <a
                    href={letter.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative mt-3 block overflow-hidden rounded-xl border border-p-border bg-p-surface"
                    aria-label={`Open ${letter.name}`}
                  >
                    <iframe
                      src={`${letter.href}#toolbar=0&navpanes=0&scrollbar=0&page=1`}
                      title={`${letter.name} preview`}
                      className="h-44 w-full opacity-85 transition-opacity duration-200 group-hover:opacity-100"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-p-bg via-p-bg/80 to-transparent px-3 py-2">
                      <p className="text-xs text-p-text">Preview</p>
                    </div>
                  </a>
                  <a
                    href={letter.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center text-xs text-p-muted transition-colors hover:text-p-text"
                  >
                    View letter
                  </a>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Section separator (full width) */}
          <div className="pointer-events-none mt-12 h-px w-full bg-p-line sm:relative sm:left-1/2 sm:w-screen sm:-translate-x-1/2" />

          {/* Projects section */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionVariants}
            className="mt-12"
          >
            <p className="text-center text-sm text-p-text">Here are some of my <span className="text-p-text">Projects</span></p>
            <div className="mt-8">
              <h2 className="text-2xl text-p-text"></h2>
              <div className="mt-4 h-px w-full bg-p-line" />
            </div>

            <motion.div variants={listVariants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mt-8 space-y-6">
              {projects.map((p) => (
                <motion.div
                  key={p.title}
                  variants={itemVariants}
                  className="border-b border-p-border pb-5"
                >
                  <div className="flex items-start gap-5">
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden sm:block w-40 shrink-0 overflow-hidden rounded-lg border border-p-border bg-p-surface"
                    >
                      <img src={p.preview} alt={`${p.title} preview`} className="h-24 w-full object-cover" />
                    </a>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <a href={p.href} className="text-lg font-semibold text-p-text">
                          {p.title}
                        </a>
                        <a
                          href={p.repo}
                          aria-label={`${p.title} GitHub`}
                          title="GitHub"
                          className="shrink-0 text-p-text hover:text-p-text"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FiGithub className="h-5 w-5" />
                        </a>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-p-text">
                        {expandedProjects[p.title] ? p.desc : `${p.desc.slice(0, 120)}...`}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleProjectDescription(p.title)}
                        className="mt-2 text-xs text-p-muted transition-colors hover:text-p-text"
                      >
                        {expandedProjects[p.title] ? 'Show less' : 'Read more'}
                      </button>
                      <div className="mt-3">
                        <a
                          href={p.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-p-muted transition-colors hover:text-p-text"
                        >
                          Link to website
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Section separator (full width) */}
          <div className="pointer-events-none mt-12 h-px w-full bg-p-line sm:relative sm:left-1/2 sm:w-screen sm:-translate-x-1/2" />

          {/* Blog / Articles section */}
          <motion.div
            id="blog"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionVariants}
            className="mt-12 scroll-mt-24"
          >
            <p className="text-center text-sm text-p-text">
              Blog / <span className="text-p-text">Articles</span>
            </p>

            <motion.div variants={listVariants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mt-8 space-y-4">
              {blogs.map((post) => {
                const cardClassName =
                  'block rounded-2xl border border-p-border bg-p-surface px-5 py-4 text-p-text shadow-p-card hover:border-p-border-strong'

                return (
                  <motion.div key={post.slug} variants={itemVariants} whileHover={{ y: -4 }}>
                    {post.content ? (
                      <Link to={`/blog/${post.slug}`} className={cardClassName}>
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-sm font-medium">{post.title}</span>
                          <span className="text-xs text-p-muted">Read</span>
                        </div>
                      </Link>
                    ) : (
                      <a
                        href={post.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cardClassName}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-sm font-medium">{post.title}</span>
                          <span className="text-xs text-p-muted">Read</span>
                        </div>
                      </a>
                    )}
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>

          </div>
          {/* Footer */}
          <div className="pointer-events-none mt-3 mb-1 h-px w-full bg-p-line sm:relative sm:left-1/2 sm:w-screen sm:-translate-x-1/2" />
          <footer className="pb-16 text-center text-sm text-p-muted">
          </footer>

        </section>
      </div>
    </main>
  )
}

export default Home

