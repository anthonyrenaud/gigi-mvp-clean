
'use client';
import { useState } from 'react';

type Card = { type:string; name:string; city?:string; country?:string; destination?:string; why:string; status?:string; description?:string; attributes?:string; };
type Msg = { role:'user'|'gigi'; text:string; hotels?:Card[]; tips?:Card[] };

const starters = [
  'I want a romantic weekend in Saint-Tropez',
  'Plan 3 days in Venice with great restaurants',
  'Where should I go in October for a honeymoon?',
  'Find me a hotel in Marrakech with character'
];

export default function Home(){
  const [messages,setMessages]=useState<Msg[]>([{role:'gigi', text:'Good evening. Where are you dreaming of going next? Tell me the destination, dates or mood — I will keep it curated, honest and practical.'}]);
  const [input,setInput]=useState('');
  const [loading,setLoading]=useState(false);
  async function send(text?:string){
    const message=(text ?? input).trim(); if(!message) return;
    setInput(''); setMessages(m=>[...m,{role:'user',text:message}]); setLoading(true);
    const res=await fetch('/api/recommend',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message})});
    const data=await res.json();
    setMessages(m=>[...m,{role:'gigi',text:data.intro,hotels:data.hotels,tips:data.tips}]); setLoading(false);
  }
  return <main className="shell"><section className="phone">
    <header className="header"><div><div className="logo">Gigi</div><div className="sub">Your personal travel advisor by gloobles</div></div><div className="pill">MVP · Hotels + Tips search</div></header>
    <div className="chat">
      {messages.map((m,i)=><div key={i}>
        <div className={`msg ${m.role==='user'?'user':'gigi'}`}>{m.text}</div>
        {m.hotels?.length ? <Cards title="Hotels I would check first" items={m.hotels}/> : null}
        {m.tips?.length ? <Cards title="Places & tips to build around" items={m.tips}/> : null}
      </div>)}
      {messages.length===1 && <div className="starters">{starters.map(s=><button className="starter" key={s} onClick={()=>send(s)}>{s}</button>)}</div>}
      {loading && <div className="msg gigi">Let me check the gloobles files…</div>}
    </div>
    <form className="composer" onSubmit={(e)=>{e.preventDefault(); send();}}><input value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask Gigi anything..."/><button>Send</button></form>
  </section></main>
}
function Cards({title,items}:{title:string;items:Card[]}){return <div><div className="small">{title}</div><div className="cards">{items.map((c,i)=><article className="card" key={i}><h3>{c.name}</h3><div className="meta">{c.city || c.destination}{c.country ? `, ${c.country}`:''}{c.status ? ` · ${c.status}`:''}</div><p className="why">{c.why}</p>{c.attributes && <p className="small">{c.attributes}</p>}<button className="btn" onClick={()=>alert('Booking request captured for '+c.name)}>Request booking</button></article>)}</div></div>}
