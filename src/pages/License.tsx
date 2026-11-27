import { useEffect, useState } from 'react'
import { AlertCircle, Check, Copy, ExternalLink, FileText, LoaderCircle, RefreshCw } from 'lucide-react'
import { API, REPO_URL } from '../lib/github'
import { PageHeading } from '../components/Layout'
type GithubContent={content:string;encoding:string;html_url:string;download_url:string}
export default function LicensePage(){
 const [text,setText]=useState(''),[loading,setLoading]=useState(true),[error,setError]=useState(''),[copied,setCopied]=useState(false),[source,setSource]=useState('')
 const load=async()=>{setLoading(true);setError('');try{let result:GithubContent|null=null;for(const branch of ['main','master']){const response=await fetch(`${API}/contents/LICENSE?ref=${branch}`,{headers:{Accept:'application/vnd.github+json'}});if(response.ok){result=await response.json();break}if(response.status!==404)throw new Error(response.status===403?'GitHub API rate limit reached.':'Unable to retrieve the repository license.')}if(!result)throw new Error('No LICENSE file was found on the main or master branch.');if(result.encoding==='base64')setText(decodeURIComponent(escape(atob(result.content.replace(/\n/g,'')))));else setText(result.content);setSource(result.html_url)}catch(e){setError(e instanceof Error?e.message:'Unable to load license.')}finally{setLoading(false)}}
 useEffect(()=>{load()},[])
 const copy=async()=>{try{await navigator.clipboard.writeText(text);setCopied(true);window.setTimeout(()=>setCopied(false),1800)}catch{setError('Clipboard access was blocked by your browser. You can still select and copy the text below.')}}
 return <div className="inner-page"><PageHeading eyebrow="LEGAL / 01" title="MIT License" description="Open source, with clear terms. This page displays the license text published in the official Yozakura Launcher repository."/>
  <section className="legal-panel"><div className="legal-toolbar"><div className="legal-file"><FileText size={17}/><div><strong>LICENSE</strong><small>Source of truth · GitHub repository</small></div></div><div className="toolbar-actions">{source&&<a className="icon-action" href={source} target="_blank" rel="noreferrer"><ExternalLink size={14}/> Original file</a>}<button className="icon-action" onClick={copy} disabled={!text}><>{copied?<Check size={14}/>:<Copy size={14}/>} {copied?'Copied':'Copy text'}</></button></div></div>
   {loading&&<div className="state-box"><LoaderCircle className="spin"/> Loading the official LICENSE file…</div>}{error&&<div className="state-box state-error"><AlertCircle/><div><strong>License file unavailable.</strong><p>{error}</p><button className="inline-button" onClick={load}><RefreshCw size={14}/> Retry</button><p><a className="inline-link" href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noreferrer">Check the repository manually <ExternalLink size={13}/></a></p></div></div>}
   {text&&<pre className="license-text">{text}</pre>}
  </section><p className="legal-note">The license text above is retrieved from the repository at runtime. If the repository's LICENSE file changes, this page reflects the published source rather than maintaining a separate copy.</p>
 </div>
}
