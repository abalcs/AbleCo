import { Hero } from '@/components/sections/Hero'
import { Stats } from '@/components/sections/Stats'
import { Values } from '@/components/sections/Values'
import { FeaturedProjects } from '@/components/sections/FeaturedProjects'
import { Quote } from '@/components/sections/Quote'
import { TeamPreview } from '@/components/sections/TeamPreview'
import { CTA } from '@/components/sections/CTA'

export function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Values />
      <FeaturedProjects />
      <Quote />
      <TeamPreview />
      <CTA />
    </>
  )
}
