import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageLayout from '../components/PageLayout'
import TextHighlighter from '../components/TextHighlighter'
import { getBlogBySlug } from '../data/blogs'
import { sectionVariants } from '../utils/animations'

const highlightTransition = { duration: 0.9, delay: 0, ease: [0.22, 1, 0.36, 1] }
const highlightInView = { once: true, initial: false, amount: 0.6 }
const highlightClass = 'rounded-[0.3em] px-px'

function renderHighlightedText(text, keyPrefix) {
  const parts = []
  const pattern = /\[\[(.+?)\]\]/g
  let lastIndex = 0
  let match = pattern.exec(text)
  let highlightIndex = 0

  while (match) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index))
    }

    parts.push(
      <TextHighlighter
        key={`${keyPrefix}-${highlightIndex}`}
        className={highlightClass}
        highlightColor="var(--blog-highlight)"
        transition={highlightTransition}
        useInViewOptions={highlightInView}
      >
        {match[1]}
      </TextHighlighter>,
    )

    lastIndex = match.index + match[0].length
    highlightIndex += 1
    match = pattern.exec(text)
  }

  if (highlightIndex === 0) return text

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex))
  }

  return parts
}

function BlogPost() {
  const { slug } = useParams()
  const blog = getBlogBySlug(slug)

  if (!blog?.content) {
    return <Navigate to="/" replace state={{ scrollTo: 'blog' }} />
  }

  return (
    <PageLayout title={blog.title} subtitle="Blog / Article">
      <motion.div initial="hidden" animate="show" variants={sectionVariants}>
        <Link
          to="/"
          state={{ scrollTo: 'blog' }}
          className="inline-flex items-center gap-2 text-sm text-p-muted transition-colors hover:text-p-text"
        >
          <span aria-hidden="true">←</span>
          Back to blog
        </Link>

        <div className="mt-8 space-y-6 text-[15px] leading-7 text-p-text sm:text-base">
          {blog.content.map((block, index) => {
            if (block.type === 'heading') {
              if (block.level === 3) {
                return (
                  <h3
                    key={index}
                    className="pt-2 text-lg font-semibold text-p-text"
                  >
                    {block.text}
                  </h3>
                )
              }

              return (
                <h2
                  key={index}
                  className="pt-4 text-xl font-bold text-p-text"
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
                  <code className="text-[13px] leading-6 text-p-text sm:text-sm">
                    {block.code}
                  </code>
                </pre>
              )
            }

            if (block.type === 'pre') {
              return (
                <pre
                  key={index}
                  className="overflow-x-auto whitespace-pre-wrap rounded-2xl border border-p-border bg-p-surface px-5 py-4 text-[13px] leading-6 text-p-text sm:text-sm"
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
                  <p className="italic">&ldquo;{renderHighlightedText(block.text, `q-${index}`)}&rdquo;</p>
                  {block.cite && (
                    <footer className="mt-3 text-sm text-p-muted">{block.cite}</footer>
                  )}
                </blockquote>
              )
            }

            return (
              <p
                key={index}
                className={block.emphasis ? 'font-medium text-p-text' : undefined}
              >
                {renderHighlightedText(block.text, `p-${index}`)}
              </p>
            )
          })}
        </div>
      </motion.div>
    </PageLayout>
  )
}

export default BlogPost
