
import { NextRequest, NextResponse } from 'next/server';
import hotels from '../../data/hotels.json';
import tips from '../../data/tips.json';
import destinations from '../../data/destinations.json';

type Result = { type:string; name:string; city?:string; country?:string; destination?:string; why:string; score:number; description?:string; attributes?:string; status?:string; };

function tokens(input: string) {
  return input.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter(t => t.length > 2);
}
function textOf(o: any) { return Object.values(o).filter(Boolean).join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
function scoreItem(o: any, qTokens: string[], boosts: Record<string, number> = {}) {
  const txt = textOf(o); let score = 0;
  for (const t of qTokens) if (txt.includes(t)) score += boosts[t] || 1;
  return score;
}
function inferDestination(message:string){
  const q=tokens(message);
  const candidates=(destinations as any[]).map(d=>({d, s: scoreItem(d,q)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s);
  return candidates[0]?.d?.name || '';
}
function sentence(s:string, n=180){ return (s || '').replace(/\s+/g,' ').trim().slice(0,n); }

export async function POST(req: NextRequest) {
  const { message } = await req.json();
  const qTokens = tokens(message || '');
  const destination = inferDestination(message || '');
  const hotelResults: Result[] = (hotels as any[]).map(h => {
    let score = scoreItem(h, qTokens);
    if (destination && textOf(h).includes(destination.toLowerCase())) score += 3;
    if ((h.status || '').toLowerCase().includes('must')) score += 1.5;
    if ((h.stage || '').toLowerCase().includes('signed')) score += 1;
    return { type:'hotel', name:h.name, city:h.city, country:h.country, status:h.status, score,
      why:`${h.city ? h.city + ', ' : ''}${h.country || ''}${h.status ? ' · ' + h.status : ''}. Selected in the gloobles hotel curation file.` };
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,5);

  const tipResults: Result[] = (tips as any[]).map(t => {
    let score = scoreItem(t, qTokens);
    if (destination && textOf(t).includes(destination.toLowerCase())) score += 3;
    return { type:'tip', name:t.name, destination:t.destination, description:t.description, attributes:t.attributes, score,
      why: sentence(t.description || t.attributes || `A gloobles tip in ${t.destination}.`, 220) };
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,8);

  const expensiveSignals = /luxury|palace|aman|cheval|reserve|honeymoon|anniversary|5\*|suite|high budget|expensive|luxe/i.test(message || '');
  const intro = buildIntro(message || '', destination, hotelResults, tipResults, expensiveSignals);
  return NextResponse.json({ intro, destination, hotels: hotelResults.slice(0,3), tips: tipResults.slice(0,5) });
}

function buildIntro(message:string, destination:string, hotels:Result[], tips:Result[], expensive:boolean) {
  if (!hotels.length && !tips.length) {
    return `I do not find a strong match in the current gloobles files yet. I would ask one quick question before improvising: which destination or style should I focus on?`;
  }
  const place = destination ? ` for ${destination}` : '';
  let text = `I have a few good leads${place}. I would keep it focused: ${hotels.length ? 'start with the hotels, then build the trip around the best tips nearby.' : 'start with the strongest local tips, then match the hotel.'}`;
  if (expensive) text += ` I will also include a smarter-value alternative when there is a credible one, rather than pushing only the most expensive option.`;
  text += `\n\nMy view: ${hotels[0] ? hotels[0].name + ' is the first hotel I would check' : tips[0]?.name + ' is the first place I would consider'}${hotels[0]?.city ? ' in ' + hotels[0].city : ''}.`;
  text += `\n\nBefore booking, I would still verify seasonality, weather, availability and minimum-stay rules.`;
  return text;
}
