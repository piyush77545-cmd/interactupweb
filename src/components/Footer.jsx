import { ArrowUpRight } from 'lucide-react'
import { SOCIAL_LINKS } from '../data/siteData'
import { getIcon } from './uiHelpers'

const FOOTER_LINKS = [
  { label: 'Arenas', href: '#arenas' },
  { label: 'Live Projects', href: '#projects' },
  { label: 'Ecosystems', href: '#ecosystems' },
  { label: 'Partnerships', href: '#partnerships' },
  { label: 'Portal', href: '#portal' },
  { label: 'FAQ', href: '#faq' },
]

export default function Footer() {
  return (
    <footer className="section-subtle-band border-t border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-md text-[11px] font-bold"
                style={{
                  backgroundColor: 'var(--ink-btn-bg)',
                  color: 'var(--ink-btn-text)',
                }}
              >
                IU
              </span>
              <span className="font-heading text-[16px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                InteractUp
              </span>
            </a>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
              A 100% free global &amp; pan-India public speaking, debate, and leadership
              community for students, professionals, and founders.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-[13.5px] font-medium text-[var(--text-secondary)] sm:grid-cols-3"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3 md:items-end">
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = getIcon(social.icon)
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="btn-3d-secondary flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-primary)] hover:text-[var(--accent-text)]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
            <a
              href="https://interactup.in"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-text)]"
            >
              interactup.in
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-[12.5px] text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 InteractUp. All rights reserved.</p>
          <p>Think. Compete. Create. Lead.</p>
        </div>
      </div>
    </footer>
  )
}
