"use client";
import {motion,AnimatePresence,MotionConfig} from "framer-motion";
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
    g.gain.linearRampToValueAtTime(sessionStorage.getItem("mute")?0:.05,a.currentTime+3);setOn(!sessionStorage.getItem("mute"));
    [261.6,329.6,392,493.9].forEach((f,i)=>{const o=a.createOscillator(),v=a.createGain(),l=a.createOscillator(),d=a.createGain();o.frequency.value=f/2;v.gain.value=.25;l.frequency.value=.07+i*.03;d.gain.value=.2;l.connect(d).connect(v.gain);o.connect(v).connect(g);o.start();l.start()})};
  const toggle=()=>{start();const n=!on;setOn(n);sessionStorage.setItem("mute",n?"":"1");gain.current!.gain.setTargetAtTime(n?.05:0,ac.current!.currentTime,.3)};
  return {on,start,toggle};
}
const many=(n:number)=>Array.from({length:n},(_,i)=>i);
const hues=["#ffd1e3","#e6c3a2","#ff7fb0","#fff1f6"];
const Party=()=><div className="party" aria-hidden>
  {many(36).map(i=><i key={i} className="fall" style={{left:`${(i*37)%100}%`,animationDelay:`${(i%12)*.3}s`}}/>)}
  {many(5).map(b=><div key={b} className="burst" style={{left:`${[18,80,50,28,72][b]}%`,top:`${[14,20,9,72,78][b]}%`}}>{many(14).map(i=><motion.b key={i} style={{background:hues[(i+b)%4]}} animate={{x:[0,Math.cos(i*.45)*80],y:[0,Math.sin(i*.45)*80+20],opacity:[0,1,0]}} transition={{duration:1.5,delay:b*.45,repeat:Infinity,repeatDelay:1.4}}/>)}</div>)}
  {many(40).map(i=>{const d=i%2?-1:1;return <motion.b key={i} className="pop" style={{[d>0?"left":"right"]:0,background:hues[i%4]}} animate={{x:[0,d*(40+(i*29)%180)],y:[0,-160-(i*47)%300,80],rotate:[0,d*540],opacity:[1,1,0]}} transition={{duration:2.4,repeat:Infinity,repeatDelay:1,delay:(i%5)*.05}}/>})}
  {many(14).map(i=><motion.span key={i} style={{left:`${(i*53)%96}%`,top:`${(i*31)%94}%`}} animate={{scale:[0,1,0],rotate:90}} transition={{duration:2,delay:i*.3,repeat:Infinity}}>✦</motion.span>)}
</div>;
const Words=({text}:{text:string})=><motion.p initial="a" animate="b" transition={{staggerChildren:.07,delayChildren:.2}}>{text.split(" ").map((w,i)=><span key={i}><motion.span style={{display:"inline-block"}} variants={{a:{opacity:0,y:14},b:{opacity:1,y:0}}}>{w}</motion.span>{" "}</span>)}</motion.p>;
const tap={whileHover:{scale:1.05},whileTap:{scale:.94}};

export default function Page(){
  const [intro,setIntro]=useState(true),[n,setN]=useState(0),[open,setOpen]=useState(false),[answer,setAnswer]=useState(""),[zoom,setZoom]=useState(0);
  const lock=useRef(0),touch=useRef(0),drag=useRef(0),music=useMusic(),s=scenes[n];
  const go=(d:number)=>{if(Date.now()-lock.current<500)return;lock.current=Date.now();setOpen(false);setN(v=>Math.max(0,Math.min(scenes.length-1,v+d)))};
  const enter=()=>{music.start();setIntro(false)};
  const replay=()=>{setN(0);setOpen(false);setAnswer("");setIntro(true)};
  useEffect(()=>{const q=scenes[n+1]?.p;if(q)new Image().src=`/p/${q}.webp`},[n]);
  useEffect(()=>{const k=(e:KeyboardEvent)=>{if(intro){if(e.key==="Escape")enter();return}if(e.key==="ArrowRight")go(1);if(e.key==="ArrowLeft")go(-1);if(e.key==="Escape")setZoom(0)};addEventListener("keydown",k);return()=>removeEventListener("keydown",k)});

  return <MotionConfig reducedMotion="user">{intro?<main className="intro dark"
      onPointerMove={e=>{e.currentTarget.style.setProperty("--px",`${(e.clientX/innerWidth-.5)*18}px`)}}>
    <Party/>
    <button className="close" aria-label="Close and enter" onClick={enter}>×</button>
    <div className="float">{[12,21,28,6].map((i,k)=><motion.img key={i} src={`/p/${i}.webp`} alt="Pihu" initial={{opacity:0,y:80}} animate={{opacity:1,y:[0,-14,0],rotate:k%2?5:-5}} transition={{delay:k*.2,y:{duration:4,delay:k*.5,repeat:Infinity}}}/>)}</div>
    <div className="plate"><h1><Words text="Happy New Year, my Shonna."/></h1><Words text="2027 looks a little more beautiful already."/></div>
    <motion.button className="main" onClick={enter} animate={{scale:[1,1.07,1]}} transition={{duration:1.6,repeat:Infinity}} whileHover={{boxShadow:"0 0 30px #ff7fb0"}}>Tap to enter</motion.button>
  </main>:
  <main className={s.kind==="gift"||s.kind==="letter"||s.kind==="end"?"dark":n%9>4?"rose":""}
    onTouchStart={e=>touch.current=e.touches[0].clientX}
    onTouchEnd={e=>{const d=e.changedTouches[0].clientX-touch.current;if(Math.abs(d)>70&&s.kind!=="gift")go(d<0?1:-1)}}>
    <progress value={n+1} max={scenes.length} aria-label="Progress"/>
    <button className="sound" onClick={music.toggle}>{music.on?"Sound on":"Sound off"}</button>
    {[0,1,2].map(i=><motion.span key={i} aria-hidden className={`deco d${i}`} animate={{y:[0,-18,0],rotate:[0,25,0]}} transition={{duration:5+i,repeat:Infinity}}>✦</motion.span>)}
    <AnimatePresence mode="wait"><motion.section key={n} initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} transition={{duration:.3}}>
      {s.p&&<motion.button className="frame" aria-label="View photo" onClick={()=>setZoom(s.p!)} initial={{scale:.8,rotate:n%2?7:-7}} animate={{scale:1,rotate:n%2?1.5:-1.5}} transition={{type:"spring"}} {...tap}><motion.img src={`/p/${s.p}.webp`} alt="Pihu" animate={{y:[0,-7,0]}} transition={{duration:5,repeat:Infinity}}/></motion.button>}
      {s.t.length>0&&!(s.kind==="gift"&&open)&&<div className={s.p?"words plate":"words plate big"} aria-live="polite">{s.t.map(t=><Words key={t} text={t}/>)}</div>}
      {s.kind==="ask"&&(answer?<motion.p className="plate hand" initial={{scale:0,rotate:-12}} animate={{scale:1,rotate:0}} transition={{type:"spring"}}>{answer}</motion.p>:<div>{[["Yes, obviously.","Achha? Then let me show you something else."],["I'm still deciding.","Fair enough, Panda. I've saved some good things for later."]].map(([q,a])=><motion.button key={q} className="chip" {...tap} onClick={()=>setAnswer(a)}>{q}</motion.button>)}</div>)}
      {s.kind==="plans"&&<ul className="cards">{plans.map(([e,t],i)=><motion.li key={t} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} transition={{delay:(i%4)*.12}} {...tap}><motion.i animate={{y:[0,-5,0]}} transition={{duration:2.5,delay:i*.2,repeat:Infinity}}>{e}</motion.i>{t}</motion.li>)}</ul>}
      {s.kind==="gift"&&(!open?<><motion.button className="gift" aria-label="Untie the ribbon and open" animate={{rotate:[0,-3,3,0]}} transition={{duration:1,repeat:Infinity,repeatDelay:1.5}} onClick={()=>setOpen(true)} onPointerDown={e=>{drag.current=e.clientY;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerUp={e=>{if(Math.abs(e.clientY-drag.current)>30)setOpen(true)}}><span/></motion.button><p className="hand">Ready, Pihu? Tap or pull the ribbon.</p></>:
        <motion.div className="reveal" initial={{opacity:0,scale:.6,filter:"blur(24px)"}} animate={{opacity:1,scale:1,filter:"blur(0px)"}} transition={{duration:2.2}}><img src="/imagined-together-2027.jpg" alt="An AI-generated, imagined picture of the two of us"/><p>Imagined, not a memory.</p><button className="chip" onClick={()=>save("/imagined-together-2027.jpg","imagined-together-2027.jpg")}>Save picture</button></motion.div>)}
      {s.kind==="wish"&&<><motion.ul className="wish" initial={{opacity:0,y:50}} animate={{opacity:1,y:0}}>{wishes.map((w,i)=><li key={i}>{w}</li>)}</motion.ul><button className="chip" onClick={saveWishes}>Save wishlist</button></>}
      {s.kind==="letter"&&(!open?<motion.button className="envelope" {...tap} animate={{y:[0,-10,0]}} transition={{duration:3,repeat:Infinity}} onClick={()=>setOpen(true)}>Open your letter</motion.button>:
        <><button className="chip" onClick={()=>save(letter.image,letter.file)}>Save letter</button><motion.img className="letter" src={letter.image} alt={letter.alt} style={{transformOrigin:"top",transformPerspective:900}} initial={{rotateX:-95,opacity:0}} animate={{rotateX:0,opacity:1}} transition={{duration:2.4,ease:"easeOut"}}/></>)}
      {s.kind==="end"&&<><button className="chip" onClick={()=>go(-1)}>Read it again</button><button className="chip" onClick={replay}>Replay</button></>}
    </motion.section></AnimatePresence>
    <nav>{n>0?<button onClick={()=>go(-1)}>Back</button>:<span/>}{s.kind!=="end"&&<motion.button className="main" {...tap} onClick={()=>go(1)}>{s.kind==="gift"&&!open?"Skip for now":"Continue"}</motion.button>}</nav>
    {zoom>0&&<button className="zoom" onClick={()=>setZoom(0)} aria-label="Close photo"><img src={`/p/${zoom}.webp`} alt="Pihu"/></button>}
  </main>}</MotionConfig>;
}
