"use client";
import {motion,AnimatePresence,MotionConfig} from "framer-motion";
import {useEffect,useRef,useState} from "react";
import {scenes,plans,wishes,letter} from "./content";

async function save(url:string,name:string){
  const blob=await (await fetch(url)).blob(),file=new File([blob],name,{type:blob.type});
  if(matchMedia("(pointer:coarse)").matches&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if((e as Error).name==="AbortError")return}}
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();
}
async function saveList(items:string[],done:string[]){
  await document.fonts.load('400 40px Figtree');await document.fonts.load('500 60px "Bodoni Moda"');
  const c=document.createElement("canvas");c.width=1200;c.height=300+items.length*90;const x=c.getContext("2d")!;
  x.fillStyle="#fff5f8";x.fillRect(0,0,c.width,c.height);
  x.fillStyle="#412632";x.font='500 68px "Bodoni Moda"';x.fillText("Our 2027 Checklist ❤️",120,160);
  items.forEach((w,i)=>{const y=270+i*90;x.strokeStyle="#c4648c";x.lineWidth=4;x.strokeRect(120,y-36,44,44);x.fillStyle="#c4648c";x.font="400 40px Figtree";if(done.includes(w))x.fillText("✓",124,y);x.fillStyle="#412632";x.fillText(w,200,y)});
  save(c.toDataURL("image/png"),"our-2027-checklist.png");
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
  const [intro,setIntro]=useState(true),[n,setN]=useState(0),[open,setOpen]=useState(false),[zoom,setZoom]=useState(0),[done,setDone]=useState<string[]>([]);
  const lock=useRef(0),touch=useRef(0),drag=useRef(0),music=useMusic(),s=scenes[n];
  const go=(d:number)=>{if(s.kind==="end"||(d>0&&s.kind==="gift"&&!open))return;if(Date.now()-lock.current<500)return;lock.current=Date.now();setOpen(false);setN(v=>Math.max(0,Math.min(scenes.length-1,v+d)))};
  const enter=()=>{music.start();setIntro(false)};
  const replay=()=>{setN(0);setOpen(false);setDone([]);setIntro(true)};
  const cache=useRef<HTMLImageElement[]>([]);   useEffect(()=>{cache.current=[...Array.from({length:30},(_,i)=>`/p/${i+1}.webp`),"/imagined-together-2027.jpg",letter.image].map(src=>{const im=new Image();im.src=src;return im})},[]);
  useEffect(()=>{const k=(e:KeyboardEvent)=>{if(intro){if(e.key==="Escape")enter();return}if(e.key==="ArrowRight")go(1);if(e.key==="ArrowLeft")go(-1);if(e.key==="Escape")setZoom(0)};addEventListener("keydown",k);return()=>removeEventListener("keydown",k)});

  return <MotionConfig reducedMotion="user">{intro?<main className="intro dark"
      onPointerMove={e=>{e.currentTarget.style.setProperty("--px",`${(e.clientX/innerWidth-.5)*18}px`)}}>
    <Party/>
    <button className="close" aria-label="Close and enter" onClick={enter}>×</button>
    <div className="float">{[12,21,28,6].map((i,k)=><motion.img key={i} src={`/p/${i}.webp`} alt="Pihu" initial={{opacity:0,y:80}} animate={{opacity:1,y:[0,-14,0],rotate:k%2?5:-5}} transition={{delay:k*.2,y:{duration:4,delay:k*.5,repeat:Infinity}}}/>)}</div>
    <div className="plate"><h1><Words text="Happy New Year, my Shonna."/></h1><Words text="2027 looks a little more beautiful already."/></div>
    <motion.button className="main" onClick={enter} animate={{scale:[1,1.07,1]}} transition={{duration:1.6,repeat:Infinity}} whileHover={{boxShadow:"0 0 30px #ff7fb0"}}>Tap to enter</motion.button>
  </main>:
  <main className={"soft"}
    onTouchStart={e=>touch.current=e.touches[0].clientX}
    onTouchEnd={e=>{const d=e.changedTouches[0].clientX-touch.current;if(Math.abs(d)>70)go(d<0?1:-1)}}>
    <progress value={n+1} max={scenes.length} aria-label="Progress"/>
    {s.kind!=="end"?<button className="sound" onClick={music.toggle}>{music.on?"Sound on":"Sound off"}</button>:<span/>}
    <AnimatePresence mode="wait"><motion.section key={n} initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} transition={{duration:.3}}>
      {s.p&&<motion.button className="frame" aria-label="View photo" onClick={()=>setZoom(s.p!)} initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.8}}><img src={`/p/${s.p}.webp`} alt="Pihu"/></motion.button>}
      {s.t.length>0&&!(s.kind==="gift"&&open)&&<div className={s.p?"words":"words big"} aria-live="polite">{s.t.map(t=><Words key={t} text={t}/>)}</div>}
      {s.kind==="glimpse"&&<motion.button className="chip" {...tap} onClick={()=>go(1)}>Continue</motion.button>}
      {s.kind==="plans"&&<ul className="cards">{plans.map(([e,t],i)=><motion.li key={t} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} transition={{delay:(i%4)*.12}} {...tap}><motion.i animate={{y:[0,-5,0]}} transition={{duration:2.5,delay:i*.2,repeat:Infinity}}>{e}</motion.i>{t}</motion.li>)}</ul>}
      {s.kind==="gift"&&<AnimatePresence mode="wait">{!open?<motion.button key="box" className="gift" aria-label="Tap to open the box" exit={{opacity:0,scale:1.15}} transition={{duration:.7}} {...tap} onClick={()=>setOpen(true)}><motion.span exit={{y:-90,opacity:0}}/></motion.button>:
        <motion.div key="pic" className="reveal" initial={{opacity:0,y:30,filter:"blur(18px)"}} animate={{opacity:1,y:0,filter:"blur(0px)"}} transition={{duration:1.8}}><img src="/imagined-together-2027.jpg" alt="An imagined picture of the two of us"/><p>Not a memory just yet, but a little glimpse of something I'd love for us to make real in 2027.</p><p className="hand">Some imaginations deserve their own photographs.</p><div><button className="chip" onClick={()=>save("/imagined-together-2027.jpg","imagined-together-2027.jpg")}>Save picture</button><button className="chip" onClick={()=>go(1)}>Continue</button></div></motion.div>}</AnimatePresence>}
      {s.kind==="wish"&&<><ul className="check">{wishes.map((w,i)=><motion.li key={w} initial={{opacity:0,x:-14}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:(i%9)*.05}}><label><input type="checkbox" checked={done.includes(w)} onChange={()=>setDone(d=>d.includes(w)?d.filter(v=>v!==w):[...d,w])}/><span>{w}</span></label></motion.li>)}</ul>
        <div><button className="chip" disabled={!done.length} onClick={()=>saveList(wishes.filter(w=>done.includes(w)),done)}>Save Our Checklist</button><button className="chip" onClick={()=>saveList(wishes,done)}>Save full list</button></div></>}
      {s.kind==="letter"&&(!open?<motion.button className="envelope" {...tap} animate={{y:[0,-10,0]}} transition={{duration:3,repeat:Infinity}} onClick={()=>setOpen(true)}>Tap to open my emotions.</motion.button>:
        <><button className="chip" onClick={()=>save(letter.image,letter.file)}>Save letter</button><motion.img className="letter" src={letter.image} alt={letter.alt} style={{transformOrigin:"top",transformPerspective:900}} initial={{rotateX:-95,opacity:0}} animate={{rotateX:0,opacity:1}} transition={{duration:2.4,ease:"easeOut"}}/></>)}
      {s.kind==="end"&&<motion.button className="chip" {...tap} onClick={replay}>Replay</motion.button>}
    </motion.section></AnimatePresence>
    {s.kind!=="end"&&<nav>{n>0?<button onClick={()=>go(-1)}>Back</button>:<span/>}{!["gift","glimpse"].includes(s.kind||"")&&<motion.button className="main" {...tap} onClick={()=>go(1)}>Continue</motion.button>}</nav>}
    {zoom>0&&<button className="zoom" onClick={()=>setZoom(0)} aria-label="Close photo"><img src={`/p/${zoom}.webp`} alt="Pihu"/></button>}
  </main>}</MotionConfig>;
}
