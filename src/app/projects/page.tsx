import { Suspense } from 'react'
import { Loader } from '@/components/_custom/loader'
import { ProjectsWithSearch } from '@/components/projects-with-search'

export default function ProjectsPage() {
  return (
    <Suspense fallback={<Loader />}>
      <ProjectsWithSearch />
    </Suspense>
  )
}
