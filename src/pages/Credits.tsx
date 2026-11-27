import { useEffect, useState } from 'react'
import { AlertCircle, ArrowUpRight, ExternalLink, Github, Heart, LoaderCircle, RefreshCw, Users } from 'lucide-react'
import { API, REPO_URL, githubFetch } from '../lib/github'
import { PageHeading } from '../components/Layout'
type Contributor={login:string;avatar_url:string;html_url:string;contributions:number;type:string}
export default function Credits(){const [people,setPeople]=useState<Contributor[]>([]),[loading,setLoading]=useState(true),[error,setError]=useState('')
 const load=()=>{setLoading(true);setError('');githubFetch<Contributor[]>(`${API}/contributors?per_page=100`).then(setPeople).catch(e=>setError(e instanceof Error?e.message:'Unable to load contributors.')).finally(()=>setLoading(false))};useEffect(()=>{load()},[])
 return <div className="inner-page"><PageHeading eyebrow="THE PEOPLE BEHIND IT" title="Made by many hands." description="Yozakura is part of a wider open-source world. This page recognizes the people and projects that make the journey possible."/>
  <section className="credits-org"><div className="org-mark"><img src="/assets/yozakura-flower.png"/></div><div><span className="eyebrow-small">PROJECT ORGANIZATION</span><h2>Amagiri Entertainment</h2><p>Creator and maintainer of Yozakura Launcher. Building thoughtful digital experiences with a community-first spirit.</p><a href="https://github.com/AmagiriEntertainment" target="_blank" rel="noreferrer">Visit organization <ArrowUpRight size={14}/></a></div></section>
  <section className="contributors-section"><div className="section-kicker">OPEN SOURCE CONTRIBUTORS</div><div className="contributors-heading"><h2>People who make it happen.</h2><span><Users size={14}/> GitHub contributors</span></div>
   {loading&&<div className="state-box"><LoaderCircle className="spin"/> Loading contributor information from GitHub…</div>}{error&&<div className="state-box state-error"><AlertCircle/><div><strong>Contributor list unavailable.</strong><p>{error}</p><button className="inline-button" onClick={load}><RefreshCw size={14}/> Retry</button></div></div>}
   {!loading&&!error&&people.length===0&&<div className="state-box">No public contributors are currently listed by GitHub.</div>}
   <div className="contributor-grid">{people.map(person=><a className="contributor-card" key={person.login} href={person.html_url} target="_blank" rel="noreferrer"><img src={person.avatar_url} alt=""/><span><strong>{person.login}</strong><small>{person.contributions} contributions</small></span><ArrowUpRight size={14}/></a>)}</div>
  </section>
  <section className="thanks-panel"><Heart/><div><h3>To the open-source community.</h3><p>To every maintainer, contributor, artist, tester, and curious player whose work makes tools like this possible — thank you. Your work matters.</p></div></section>
  <div className="credits-links"><a href={`${REPO_URL}/graphs/contributors`} target="_blank" rel="noreferrer">Full contribution graph <ExternalLink size={13}/></a><a href="/third-party-licenses">Third-party acknowledgements <ArrowUpRight size={13}/></a></div>
 </div>}
