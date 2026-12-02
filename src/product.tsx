import React from 'react'
import { Navbar } from './shared/components/Navbar'
import { Footer } from './shared/components/Footer'
import { NavTarget } from './shared/site'
import { ProductHero } from './components/product/ProductHero'
import { CoreCapabilitiesSection } from './components/product/CoreCapabilitiesSection'
import { WorkflowSection } from './components/product/WorkflowSection'
import { TechnicalArchitectureSection } from './components/product/TechnicalArchitectureSection'
import { TechnologyFoundationSection } from './components/product/TechnologyFoundationSection'
import { GovernanceSection } from './components/product/GovernanceSection'
import { RoadmapSection } from './components/product/RoadmapSection'
import { UseCasesSection } from './components/product/UseCasesSection'
import { FinalCtaSection } from './components/product/FinalCtaSection'

export default function ProductPage() {
  const handleNav = (target: NavTarget) => {
    if (target.page === 'home') {
      const hash = target.section && target.section !== 'home' ? `#${target.section}` : ''
      window.location.assign(`/${hash}`)
      return
    }
    window.location.assign('/')
  }

  const handleCta = () => {
    window.location.assign('/#contact')
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-paper font-sans text-navy">
      <Navbar active="solutions" onNav={handleNav} onCta={handleCta} />

      <main id="product-main">
        <ProductHero />
        <CoreCapabilitiesSection />
        <WorkflowSection />
        <TechnicalArchitectureSection />
        <TechnologyFoundationSection />
        <GovernanceSection />
        <RoadmapSection />
        <UseCasesSection />
        <FinalCtaSection />
      </main>

      <Footer onNav={handleNav} />
    </div>
  )
}
