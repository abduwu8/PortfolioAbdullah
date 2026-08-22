import PageTitle from './PageTitle'

function Section({ id, title, subtitle, children, className = '' }) {
  return (
    <section id={id} className={`w-full ${className}`}>
      {title && <PageTitle title={title} subtitle={subtitle} />}
      {children}
    </section>
  )
}

export default Section
