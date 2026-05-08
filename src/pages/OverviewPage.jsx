import { useEffect } from 'react'
import UsersSection from '../sections/Users/UsersSection'
import CentersSection from '../sections/Centers/CentersSection'
import StudentsSection from '../sections/Students/StudentsSection'
import MentorsSection from '../sections/Mentors/MentorsSection'
import TeachersSection from '../sections/Teachers/TeachersSection'
import ParentsSection from '../sections/Parents/ParentsSection'

function OverviewPage() {
  useEffect(() => {
    const targetId = window.location.hash.slice(1)
    if (!targetId) return undefined

    const timeoutId = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ block: 'start' })
    }, 260)

    return () => window.clearTimeout(timeoutId)
  }, [])

  return (
    <>
      <header className="page-heading">
        <h1>Analytics Page</h1>
      </header>
      <UsersSection />
      <CentersSection />
      <StudentsSection />
      <MentorsSection />
      <TeachersSection />
      <ParentsSection />
    </>
  )
}

export default OverviewPage
