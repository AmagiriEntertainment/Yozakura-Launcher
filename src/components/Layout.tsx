import { useState, type ReactNode } from 'react'
import { Menu, X, Github, ArrowUpRight, Flower2 } from 'lucide-react'
import { REPO_URL } from '../lib/github'

const links = [{ label: 'Home', href: '/' }, { label: 'Features', href: '/#features' }, { label: 'Download', href: '/download' }, { label: 'License', href: '/license' }, { label: 'Credits', href: '/credits' }]
export function Header() {
  const [open, setOpen] = useState(false)
  return <header className="header"><a className="brand" href="/" aria-label="Yozakura home"><img src="/assets/yozakura-wordmark.png"/></a>
    <nav className={open ? 'nav nav-open' : 'nav'}>{links.map(item => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}<a className="nav-github" href={REPO_URL} target="_blank" rel="noreferrer"><Github size={15}/> GitHub <ArrowUpRight size={13}/></a></nav>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
  </header>
}
export function Footer() {
  return <footer className="footer"><div className="footer-top"><div className="footer-brand"><img src="/assets/yozakura-flower.png"/><div><strong>YOZAKURA</strong><small>Made with care by Amagiri Entertainment</small></div></div><p>Every world has a story.<br/>Make yours unforgettable.</p></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Amagiri Entertainment. All rights reserved.</span><div><a href="/license">MIT License</a><a href="/third-party-licenses">Third-party notices</a><a href="/credits">Credits</a><a href={REPO_URL} target="_blank" rel="noreferrer">GitHub ↗</a></div></div></footer>
}
export function Shell({ children }: { children: ReactNode }) { return <><Header/><main>{children}</main><Footer/></> }
export function PageHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) { return <div className="page-heading"><span className="eyebrow"><Flower2 size={13}/>{eyebrow}</span><h1>{title}</h1><p>{description}</p></div> }
