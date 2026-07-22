import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getBlogBySlug } from '../data/blogs'

const sectionVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

function BlogPost() {
  const { slug } = useParams()
  const blog = getBlogBySlug(slug)

  if (!blog?.content) {
    return <Navigate to="/" replace />
  }

  return (
    <main className="relative min-h-screen w-full bg-p-bg text-p-text">
      <div className="relative mx-auto flex min-h-screen w-full max-w-3xl flex-col pt-14 sm:pt-20">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-px bg-p-line" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-px bg-p-line" />

        <article className="w-full px-6 pb-20">
          <motion.div
            initial="hidden"
            animate="show"
            variants={sectionVariants}
          >
            <Link
              to="/#blog"
              className="inline-flex items-center gap-2 text-sm text-p-muted transition-colors hover:text-p-text"
            >
              <span aria-hidden="true">←</span>
              Back to portfolio
            </Link>

            <header className="mt-8 border-b border-p-border pb-8">
              <p className="text-xs uppercase tracking-[0.2em] text-p-text">
                Blog / Article
              </p>
              <h1 className="mt-4 font-mono text-2xl font-bold leading-tight tracking-wide text-p-text sm:text-3xl">
                {blog.title}
              </h1>
            </header>

            <div className="mt-8 space-y-6 text-[15px] leading-7 text-p-text sm:text-base">
              {blog.content.map((block, index) => {
                if (block.type === 'heading') {
                  if (block.level === 3) {
                    return (
                      <h3
                        key={index}
                        className="pt-2 font-mono text-lg font-semibold text-p-text"
                      >
                        {block.text}
                      </h3>
                    )
                  }

                  return (
                    <h2
                      key={index}
                      className="border-t border-p-border pt-8 font-mono text-xl font-bold text-p-text"
                    >
                      {block.text}
                    </h2>
                  )
                }

                if (block.type === 'code') {
                  return (
                    <pre
                      key={index}
                      className="overflow-x-auto rounded-2xl border border-p-border bg-p-surface px-5 py-4"
                    >
                      <code className="font-mono text-[13px] leading-6 text-p-text sm:text-sm">
                        {block.code}
                      </code>
                    </pre>
                  )
                }

                if (block.type === 'pre') {
                  return (
                    <pre
                      key={index}
                      className="overflow-x-auto whitespace-pre-wrap rounded-2xl border border-p-border bg-p-surface px-5 py-4 font-mono text-[13px] leading-6 text-p-text sm:text-sm"
                    >
                      {block.text}
                    </pre>
                  )
                }

                if (block.type === 'quote') {
                  return (
                    <blockquote
                      key={index}
                      className="rounded-2xl border border-p-border bg-p-surface px-5 py-4 text-p-text"
                    >
                      <p className="italic">&ldquo;{block.text}&rdquo;</p>
                      {block.cite && (
                        <footer className="mt-3 text-sm text-p-muted">
                          {block.cite}
                        </footer>
                      )}
                    </blockquote>
                  )
                }

                return (
                  <p
                    key={index}
                    className={block.emphasis ? 'font-medium text-p-text' : undefined}
                  >
                    {block.text}
                  </p>
                )
              })}
            </div>
          </motion.div>
        </article>
      </div>
    </main>
  )
}

export default BlogPost
