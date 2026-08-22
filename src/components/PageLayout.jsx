import ProfileHeader from './ProfileHeader'
import PageTitle from './PageTitle'

function PageLayout({ children, title, subtitle, showProfile = false }) {
  const isStandalone = Boolean(title)

  return (
    <main className="relative min-h-screen w-full bg-p-bg text-p-text">
      <div
        className={`relative mx-auto flex w-full max-w-3xl flex-col items-stretch pt-[78px] ${
          isStandalone ? 'min-h-screen' : ''
        }`}
      >
        {showProfile && <ProfileHeader />}
        {isStandalone && <PageTitle title={title} subtitle={subtitle} />}

        <div className={`w-full flex-1 ${isStandalone ? 'px-6 pb-16' : ''}`}>{children}</div>
      </div>
    </main>
  )
}

export default PageLayout
