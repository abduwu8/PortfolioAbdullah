import { motion } from 'framer-motion'
import CardSwap, { Card } from '../components/CardFlip'
import emailIcon from '../assets/Logos/email.png'
import twitterIcon from '../assets/Logos/twitter.png'
import githubIcon from '../assets/Logos/github.png'
import linkedinIcon from '../assets/Logos/linkedin.png'
import peerlistIcon from '../assets/Logos/donation.png'
import resumePdf from '../ResumeATS.pdf'
import { listVariants, sectionVariants } from '../utils/animations'

function AboutSection() {
  return (
    <div className="px-6 pb-16">
      <motion.div
        initial="hidden"
        animate="show"
        variants={listVariants}
        className="mt-8 space-y-5 text-[15px] leading-7 text-p-text sm:text-base"
      >
        <p>
          I&apos;m <span className="text-p-text">Abdullah</span>, a 20yo developer. I blend creativity with practical engineering.
        </p>
        <p>
          I geek out on{' '}
          <span className="font-semibold text-p-text">
            software development &amp; AI/ML experiments
          </span>
          . Front-end flair? Backend brains? Got both.{' '}
          <span className="font-semibold text-p-text">And of course, research work!</span>
        </p>
        <p>
        I’m a software engineer with a huge passion for research and open-source development. I love building across the whole application and experimenting with new tech. I'm always down to chat about engineering blogs, good tech books, or fun side projects!
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
        className="mt-10"
      >
        <p className="text-center text-sm font-medium text-p-text">
          Curriculum Vitae
        </p>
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
                  <p className="text-sm font-medium text-p-text">Resume / CV</p>
                  <h3 className="mt-2 text-lg text-p-text">Career Snapshot</h3>
                  <p className="mt-3 text-sm leading-6 text-p-text">
                    A quick walkthrough of my internships, impactful builds, technical stack, and
                    the work I care about.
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

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
        className="mt-10 space-y-4"
      >
        <p className="text-center text-sm text-p-muted">
          Find me around the <span className="text-p-text">web</span>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <motion.a
            whileHover={{ y: -3, scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:abdullahabdukhan@gmail.com"
            aria-label="Email"
            title="Email"
          >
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
            aria-label="Donate"
            title="Donate"
          >
            <img src={peerlistIcon} alt="" className="mono-icon h-7 w-7 opacity-80 transition-opacity hover:opacity-100" />
          </motion.a>
        </div>
      </motion.div>
    </div>
  )
}

export default AboutSection
