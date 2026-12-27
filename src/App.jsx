import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ThemeProvider } from './components/environment/ThemeProvider'
import WeatherEnvironment from './components/environment/WeatherEnvironment'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsStrip from './components/StatsStrip'
import Competitions from './components/Competitions'
import LiveProjects from './components/LiveProjects'
import Ecosystems from './components/Ecosystems'
import Partnerships from './components/Partnerships'
import FaqAndPortal from './components/FaqAndPortal'
import Footer from './components/Footer'
import ActionModal from './components/ActionModal'

export default function App() {
  const [modal, setModal] = useState(null)

  function openDiscover() {
    setModal({ type: 'circle' })
  }

  function openArenaApply(arena) {
    setModal({
      type: 'competition',
      badge: arena.status,
      meta: arena.highlight,
      title: arena.title,
      description: arena.summary,
      perks: arena.perks,
      submitLabel: 'Reserve Free Spot',
    })
  }

  function openProjectApply(project, selectedCity) {
    setModal({
      type: 'project',
      badge: 'Cohort Open',
      meta: `${project.tag} · ${selectedCity}`,
      title: `${project.title} — ${selectedCity}`,
      description: project.description,
      perks: project.deliverables,
      initialCity: selectedCity,
      submitLabel: `Apply for ${selectedCity}`,
    })
  }

  function openEcosystemModal(eco) {
    setModal({
      type: 'ecosystem',
      badge: eco.cadence,
      meta: eco.categoryLabel,
      title: eco.name,
      description: eco.summary,
      perks: [
        '100% free access with zero hidden membership charges',
        'Supportive peer moderators & active weekly sessions',
        'Direct onboarding link via official WhatsApp hub',
      ],
      submitLabel: `Join ${eco.name}`,
    })
  }

  function openPortalModal(card) {
    setModal({
      type: 'portal',
      badge: card.tag,
      meta: 'Free access',
      title: card.name,
      description: card.desc,
      submitLabel: card.actionLabel,
    })
  }

  function openPartnerModal() {
    setModal({
      type: 'partner',
      badge: 'Campus Alliance',
      meta: '45+ Campuses',
      title: 'Partner your college with InteractUp',
      description:
        'Bring turnkey competitions, R&D integration, live projects, internships, and international delegations directly to your students.',
      perks: [
        'Dedicated InteractUp campus success coordinator',
        'Zero institutional onboarding or hosting fees',
        'Early access to national hackathons & global delegations',
      ],
      submitLabel: 'Request Alliance Call',
    })
  }

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <div className="relative min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text-primary)] transition-colors duration-700">
          {/* Shared Environmental Sky Layer (Monsoon rain/clouds/lightning & Winter snowfall) */}
          <WeatherEnvironment />

          <div className="relative z-10">
            <Navbar />

            <main>
              <Hero onDiscover={openDiscover} />
              <StatsStrip />
              <Competitions onApply={openArenaApply} />
              <LiveProjects onApplyProject={openProjectApply} />
              <Ecosystems onSelectEcosystem={openEcosystemModal} />
              <Partnerships onPartnerClick={openPartnerModal} />
              <FaqAndPortal onPortalSelect={openPortalModal} />
            </main>

            <Footer />
          </div>

          <ActionModal modal={modal} onClose={() => setModal(null)} />
        </div>
      </ThemeProvider>
    </MotionConfig>
  )
}
