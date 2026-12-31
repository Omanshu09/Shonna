"use client";
import {useEffect,useRef,useState} from "react";
import {scenes,plans,wishes,letter} from "./content";

async function save(url:string,name:string){
  const blob=await (await fetch(url)).blob(),file=new File([blob],name,{type:blob.type});
  if(matchMedia("(pointer:coarse)").matches&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if((e as Error).name==="AbortError")return}}
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();
}
async function saveWishes(){
  await document.fonts.load('600 60px Caveat');await document.fonts.load('500 60px "Bodoni Moda"');
  const c=document.createElement("canvas");c.width=1200;c.height=2100;const x=c.getContext("2d")!;
  x.fillStyle="#fff1f6";x.fillRect(0,0,1200,2100);
  for(let i=0;i<46;i++){const px=i%2?40:1160,py=i*47;x.fillStyle="#e6c3a2";x.beginPath();x.ellipse(px,py,18,12,i,0,7);x.fill();x.strokeStyle="#412632";x.lineWidth=6;x.beginPath();x.arc(px,py,24,i,i+4);x.stroke()}
  x.fillStyle="#412632";x.textAlign="center";x.font='500 64px "Bodoni Moda"';x.fillText("Things I'd love to do with you",600,150);
  x.font="600 50px Caveat";wishes.forEach((w,i)=>x.fillText(w,600,270+i*65));
  save(c.toDataURL("image/png"),"pihu-2027-wishlist.png");
}
function useMusic(){
  const ac=useRef<AudioContext|null>(null),gain=useRef<GainNode|null>(null),[on,setOn]=useState(true);
  const start=()=>{if(ac.current){ac.current.resume();return}
    const a=ac.current=new AudioContext(),g=gain.current=a.createGain();g.gain.value=0;g.connect(a.destination);
    g.gain.linearRampToValueAtTime(localStorage.getItem("mute")?0:.05,a.currentTime+3);setOn(!localStorage.getItem("mute"));
    [261.6,329.6,392,493.9].forEach((f,i)=>{const o=a.createOscillator(),v=a.createGain(),l=a.createOscillator(),d=a.createGain();o.frequency.value=f/2;v.gain.value=.25;l.frequency.value=.07+i*.03;d.gain.value=.2;l.connect(d).connect(v.gain);o.connect(v).connect(g);o.start();l.start()})};
  const toggle=()=>{start();const n=!on;setOn(n);localStorage.setItem("mute",n?"":"1");gain.current!.gain.setTargetAtTime(n?.05:0,ac.current!.currentTime,.3)};
  return {on,start,toggle};
}
const Sparks=()=> <div className="sparks" aria-hidden>{Array.from({length:36},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,animationDelay:`${(i%12)*.3}s`}}/>)}</div>;

export default function Page(){
  const [intro,setIntro]=useState(true),[n,setN]=useState(0),[open,setOpen]=useState(false),[answer,setAnswer]=useState(""),[zoom,setZoom]=useState(0);
  const lock=useRef(0),touch=useRef(0),drag=useRef(0),music=useMusic(),s=scenes[n];
  const go=(d:number)=>{if(Date.now()-lock.current<400)return;lock.current=Date.now();setOpen(false);setN(v=>Math.max(0,Math.min(scenes.length-1,v+d)))};
  const enter=()=>{music.start();setIntro(false)};
  const replay=()=>{setN(0);setOpen(false);setAnswer("");setIntro(true)};
  useEffect(()=>{scenes[n+1]?.p?.forEach(i=>{new Image().src=`/p/${i}.webp`})},[n]);
  useEffect(()=>{const k=(e:KeyboardEvent)=>{if(intro){if(e.key==="Escape")enter();return}if(e.key==="ArrowRight")go(1);if(e.key==="ArrowLeft")go(-1);if(e.key==="Escape")setZoom(0)};addEventListener("keydown",k);return()=>removeEventListener("keydown",k)});

  if(intro)return <main className="intro dark"><Sparks/>
    <button className="close" aria-label="Close and enter" onClick={enter}>×</button>
    <div className="float">{[12,21,28,30,6].map(i=><img key={i} src={`/p/${i}.webp`} alt="Pihu"/>)}</div>
    <h1>Happy New Year, my Shonna.</h1><p>2027 looks a little more beautiful already.</p>
    <button className="main" onClick={enter}>Tap to enter</button></main>;

  const quiet=s.kind==="letter"||s.kind==="end";
  return <main className={s.kind==="gift"||quiet?"dark":n%12>7?"blush":""}
    onTouchStart={e=>touch.current=e.touches[0].clientX}
    onTouchEnd={e=>{const d=e.changedTouches[0].clientX-touch.current;if(Math.abs(d)>70&&s.kind!=="gift")go(d<0?1:-1)}}>
    <progress value={n+1} max={scenes.length} aria-label="Progress"/>
    <button className="sound" onClick={music.toggle}>{music.on?"Sound on":"Sound off"}</button>
    <section key={s.kind||s.p?.join()||n}>
      {s.p&&<div className={`photos c${s.p.length}`}>{s.p.map((i,k)=><button key={i} className={k===(s.f??0)?"focus":`side${(k-(s.f??0)+s.p!.length)%s.p!.length}`} onClick={()=>setZoom(i)} aria-label="View photo"><img src={`/p/${i}.webp`} alt="Pihu"/></button>)}</div>}
      <div className="words" aria-live="polite" key={n}>{s.t.flatMap(t=>t.split("|")).map(t=><p key={t}>{t}</p>)}</div>
      {s.kind==="ask"&&<div>{answer?<p className="hand">{answer}</p>:<><button className="chip" onClick={()=>setAnswer("Achha? Then let me show you something else.")}>Yes, obviously</button><button className="chip" onClick={()=>setAnswer("Fair enough, Panda. I saved some good parts for later.")}>I'm still deciding</button></>}</div>}
      {s.kind==="plans"&&<ul className="cards">{plans.map(p=><li key={p}>{p}</li>)}</ul>}
      {s.kind==="gift"&&(!open?<><button className="gift" aria-label="Untie the ribbon and open" onClick={()=>setOpen(true)} onPointerDown={e=>{drag.current=e.clientY;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerUp={e=>{if(Math.abs(e.clientY-drag.current)>30)setOpen(true)}}><span/></button><p className="hand">Ready, Pihu? Tap or pull the ribbon.</p></>:
        <div className="reveal"><img src="/imagined-together-2027.jpg" alt="An AI-generated, imagined picture of the two of us"/><p>This one isn't a memory. It's an AI picture of something I imagined. Maybe one day it won't need imagining.</p><button className="chip" onClick={()=>save("/imagined-together-2027.jpg","imagined-together-2027.jpg")}>Save picture</button></div>)}
      {s.kind==="wish"&&<><ul className="wish">{wishes.map((w,i)=><li key={i}>{w}</li>)}</ul><p>Only if you want this too. No rush.</p><button className="chip" onClick={saveWishes}>Save wishlist</button></>}
      {s.kind==="letter"&&(!open?<button className="envelope" onClick={()=>setOpen(true)}>Open your letter</button>:
        <><button className="chip" onClick={()=>save(letter.image,letter.file)}>Save letter</button><img className="letter" style={{animationDuration:`${letter.revealSeconds}s`}} onClick={e=>e.currentTarget.style.animation="none"} src={letter.image} alt={letter.alt}/></>)}
      {s.kind==="end"&&<><button className="chip" onClick={()=>go(-1)}>Read it again</button><button className="chip" onClick={replay}>Replay</button></>}
    </section>
    <nav>{n>0?<button onClick={()=>go(-1)}>Back</button>:<span/>}{s.kind!=="end"&&<button className="main" onClick={()=>go(1)}>{s.kind==="gift"&&!open?"Skip for now":n%3===2?"One more thing":"Continue"}</button>}</nav>
    {zoom>0&&<button className="zoom" onClick={()=>setZoom(0)} aria-label="Close photo"><img src={`/p/${zoom}.webp`} alt="Pihu"/></button>}
  </main>;
}
