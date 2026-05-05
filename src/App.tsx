import { ChevronDown, ChevronUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const issues = ['#1', '#2', '#3', '#4', '#5', '#6', '#7', '#8']

const covers: Record<string, string> = {
  '#1': '/olivia 6.png',
  '#2': '/the bad guys 1.png',
  '#3': '/the gruffalo 1.png',
  '#4': '/the wild robot 1.png',
  '#5': '/whatever after 1.png',
  '#6': '/you matter 1.png',
  '#7': '/the one and only bob 1.png',
  '#8': '/wizard of oz 1.png',
}

const colors: Record<string, string> = {
  '#2': '#FF8808',
  '#3': '#25763C',
  '#4': '#DECD48',
  '#5': '#0296D7',
  '#7': '#E08D58',
  '#6': '#D4E9F4',
  '#8': '#BBC567',
}

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return { r, g, b }
}

function blendColors(a: string, b: string, t: number) {
  const c1 = hexToRgb(a)
  const c2 = hexToRgb(b)
  const r = Math.round(c1.r + (c2.r - c1.r) * t)
  const g = Math.round(c1.g + (c2.g - c1.g) * t)
  const bl = Math.round(c1.b + (c2.b - c1.b) * t)
  return `rgb(${r},${g},${bl})`
}

const issueColors = issues.map(issue => colors[issue] ?? '#FE4735')

export default function App() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY / window.innerHeight
      const i = Math.min(Math.floor(pos), issueColors.length - 1)
      const j = Math.min(i + 1, issueColors.length - 1)
      const t = pos - Math.floor(pos)
      document.body.style.backgroundColor = blendColors(issueColors[i], issueColors[j], t)
    }
    document.body.style.backgroundColor = issueColors[0]
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header id="site-header">
        <div className="logo-title">
          <span className="logo-gani">Gani</span>
          <span className="logo-bookstore">Bookstore</span>
        </div>
        <a
          href="https://info.ganibookstore.com"
          target="_blank"
          rel="noopener noreferrer"
          className="site-contact"
        >
          info.ganibookstore.com
        </a>
        <DropdownMenu open={open} onOpenChange={setOpen}>
          <DropdownMenuTrigger asChild>
            <button className="nav-dropdown-trigger" aria-label="Toggle menu">
              Issues
              {open
                ? <ChevronUp size={16} strokeWidth={2} aria-hidden="true" />
                : <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
              }
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="dropdown-nav-content">
            {issues.map((issue) => (
              <DropdownMenuItem key={issue} asChild>
                <a href={`#issue-${issue.replace('#', '')}`}>{issue}</a>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      {issues.map((issue) => (
        <section key={issue} id={`issue-${issue.replace('#', '')}`} className="middle">
          <div className="cover">
            <img src={covers[issue]} alt={`Issue ${issue} cover`} />
            <p>Issue {issue}</p>
            <p>BUY HERE</p>
            <p>or in selected stores</p>
          </div>
        </section>
      ))}

      <div id="site-bottom">
        <footer id="site-footer">
          <p className="footer-desc">
            Gani Bookstore is a curated collection of beloved children's books that spark
            curiosity, courage, and imagination. Every great reader starts with a great story—
            and every great story starts here.
          </p>
          <p className="footer-copy">
            © 2026 <a href="#">Published by Büro Milk</a>
          </p>
          <a href="#" className="footer-privacy">
            Privacy Policy
          </a>
          <a
            href="https://info.ganibookstore.com"
            target="_blank"
            rel="noopener noreferrer"
            className="site-contact-footer"
          >
            info.ganibookstore.com
          </a>
        </footer>
        <nav id="site-nav">
          <ul>
            {issues.map((issue) => (
              <li key={issue}>
                <a href={`#issue-${issue.replace('#', '')}`}>Issue {issue}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}
