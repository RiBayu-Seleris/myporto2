import { describe, expect, it, beforeAll } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import i18n from '@/lib/i18n'
import { Workflow } from '@/sections/Workflow'
import { Expertise } from '@/sections/Expertise'
import { ResumeDocument } from '@/components/resume/ResumeDocument'

beforeAll(() => {
  window.matchMedia ||= ((q: string) => ({
    matches: false,
    media: q,
    addEventListener() {},
    removeEventListener() {},
    onchange: null,
    addListener() {},
    removeListener() {},
    dispatchEvent: () => false,
  })) as never
})

const wrap = (ui: React.ReactNode, path = '/') =>
  render(<MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>)

describe('Workflow', () => {
  it('switches the evidence when a stage is chosen', () => {
    wrap(<Workflow />)
    fireEvent.click(screen.getByRole('tab', { name: /Integrasi API/ }))
    expect(screen.getByRole('tabpanel')).toHaveTextContent('AutoClaim')
  })
})

describe('Expertise', () => {
  it('shows the projects behind a skill', () => {
    wrap(<Expertise />)
    fireEvent.click(screen.getByRole('button', { name: 'React Three Fiber' }))
    expect(screen.getByRole('link', { name: 'DRIVE landing page' })).toHaveAttribute(
      'href',
      '/projects/drive-landing-page',
    )
  })
})

describe('Resume', () => {
  it('renders in English under /en with the confirmed education period', async () => {
    await i18n.changeLanguage('en')
    wrap(<ResumeDocument />, '/en/resume')
    expect(screen.getByRole('heading', { level: 1, name: 'Rian Bayu Ananda' })).toBeInTheDocument()
    expect(screen.getByText(/2020–2025/)).toBeInTheDocument()
    expect(screen.getByText('Summary')).toBeInTheDocument()
  })
})
