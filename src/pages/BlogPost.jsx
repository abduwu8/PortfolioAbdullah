import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageLayout from '../components/PageLayout'
import { getBlogBySlug } from '../data/blogs'
import { sectionVariants } from '../utils/animations'

function BlogPost() {
  const { slug } = useParams()
  const blog = getBlogBySlug(slug)

  if (!blog?.content) {
    return <Navigate to="/#blog" replace />
  }

  return (
    <PageLayout title={blog.title} subtitle="Blog / Article">
      <motion.div initial="hidden" animate="show" variants={sectionVariants}>
        <Link
          to="/#blog"
          className="inline-flex items-center gap-2 text-sm text-p-muted transition-colors hover:text-p-text"
        >
          <span aria-hidden="true">←</span>
          Back to blog
        </Link>

        <div className="mt-8 space-y-6 border-t border-p-border pt-8 text-[15px] leading-7 text-p-text sm:text-base">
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
                  className="border-t border-p-border pt-8 text-xl font-bold text-p-text"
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
                  <p className="italic">&ldquo;{block.text}&rdquo;</p>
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
                {block.text}
              </p>
            )
          })}
        </div>
      </motion.div>
    </PageLayout>
  )
}

export default BlogPost
