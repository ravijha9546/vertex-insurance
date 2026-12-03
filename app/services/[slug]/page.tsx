import {notFound} from 'next/navigation';
import {campaigns} from '../../../lib/campaigns';
import CallButton from '../../../components/CallButton';
import LeadForm from '../../../components/LeadForm';
export function generateStaticParams(){return campaigns.map(c=>({slug:c.slug}));}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const c=campaigns.find(c=>c.slug===slug);if(!c)notFound();return <><section className="hero"><div className="wrap heroGrid"><div><p className="eyebrow">VERTEX • {c.name}</p><span className="symbol">{c.icon}</span><h1>{c.name}</h1><p className="intro">{c.description}</p><p>{c.detail}</p><CallButton/></div><LeadForm campaign={c.slug}/></div></section><section className="wrap section"><h2>How it works</h2><div className="cards steps">{['Tell us what you need','Discuss available options','Decide your next step'].map((s,i)=><div className="card" key={s}><span className="symbol">0{i+1}</span><h3>{s}</h3></div>)}</div><CallButton/></section></>}
