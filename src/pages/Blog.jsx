import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Section from '../components/Section'
import { blogs } from '../data/blogs'
import { itemVariants, listVariants, sectionVariants } from '../utils/animations'

function BlogSection() {
  return (
    <Section id="blog" title="Blog" subtitle="Articles & writing">
      <div className="px-6 pb-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
          className="mt-8"
        >
          <motion.div
            variants={listVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4"
          >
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
    </Section>
  )
}

export default BlogSection
