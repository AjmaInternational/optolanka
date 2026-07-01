import { useEffect,useRef,useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroVideo from "../assets/videos/hero.mp4";

gsap.registerPlugin(ScrollTrigger);

export default function Hero(){

const hero=useRef();
const video=useRef();
const content=useRef();
const eyebrow=useRef();
const heading=useRef();
const desc=useRef();
const buttons=useRef();

const [loaded,setLoaded]=useState(false);

useEffect(()=>{

const ctx=gsap.context(()=>{

const tl=gsap.timeline({
defaults:{ease:"power4.out"}
});

tl.set(content.current,{opacity:1})

.from(eyebrow.current,{
opacity:0,
y:24,
duration:.55
})

.from(heading.current.children,{
opacity:0,
y:90,
rotateX:-70,
transformOrigin:"50% 100%",
stagger:.12,
duration:1
},"-=.2")

.from(desc.current,{
opacity:0,
y:26,
duration:.65
},"-=.55")

.from(buttons.current.children,{
opacity:0,
y:18,
stagger:.12,
duration:.45
},"-=.35");

gsap.to(video.current,{
scale:1.12,
ease:"none",
scrollTrigger:{
trigger:hero.current,
start:"top top",
end:"bottom top",
scrub:true
}
});


},hero);

return()=>ctx.revert();

},[]);

return(

<section ref={hero} className="relative h-screen overflow-hidden bg-[#111]">

{/* Loading */}

<div className={`absolute inset-0 z-50 flex items-center justify-center bg-[#111] transition-all duration-700 ${loaded?"pointer-events-none opacity-0":"opacity-100"}`}>

<div className="flex flex-col items-center">

<div className="h-20 w-20 rounded-full border border-[#D4AF37]/25 bg-white/[0.03] backdrop-blur-xl flex items-center justify-center">

<div className="h-8 w-8 rounded-full bg-[#D4AF37] animate-pulse"/>

</div>

<p className="mt-7 text-[11px] uppercase tracking-[.55em] text-white/60">
Loading Experience
</p>

</div>

</div>

{/* Video */}

<video
ref={video}
autoPlay
muted
loop
playsInline
preload="auto"
onLoadedData={()=>setLoaded(true)}
className="absolute inset-0 h-full w-full object-cover scale-[1.18]">

<source src={heroVideo} type="video/mp4"/>

</video>

{/* Overlay */}
<div className="absolute inset-0 bg-black/68"/>
<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,.14),transparent_65%)]"/>
<div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-[180px]"/>
<div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,.55),transparent_25%,transparent_70%,rgba(0,0,0,.95))]"/>

{/* Content */}
<div className="relative z-20 flex h-full items-center justify-center px-6">
  <div ref={content} className="mx-auto flex max-w-[900px] flex-col items-center text-center opacity-0 translate-y-14">
  
<p
ref={eyebrow}
className="text-[11px] font-medium uppercase tracking-[.6em] text-[#D4AF37]">
PREMIUM OPHTHALMIC LENS DISTRIBUTOR
</p>

<div ref={heading} className="flex flex-col items-center">

<h1 className="font-['Space_Grotesk'] text-[52px] md:text-[72px] xl:text-[82px] font-extrabold uppercase leading-[.9] tracking-[-.05em] text-white">
  ENGINEERED FOR
</h1>

<h1 className="font-['Space_Grotesk'] text-[52px] md:text-[72px] xl:text-[82px] font-extrabold uppercase leading-[.9] tracking-[-.05em] text-white">
  PERFECT VISION
</h1>

</div>

<p
ref={desc}
className="mt-12 max-w-[560px] text-[17px] leading-8 text-white/70 md:text-[18px]">
Opto Lanka supplies premium ophthalmic lenses and advanced optical technologies to optical dealers, hospitals, eye clinics and vision care professionals throughout Sri Lanka.
</p>

<div
ref={buttons}
className="mt-10 flex flex-col gap-4 sm:flex-row">

<button className="rounded-full bg-[#D4AF37] px-9 py-4 text-[12px] font-semibold uppercase tracking-[.18em] text-black transition duration-300 hover:scale-105 hover:bg-[#E8C560]">
Explore Products
</button>

<button className="rounded-full border border-white/10 bg-white/5 px-9 py-4 text-[12px] font-semibold uppercase tracking-[.18em] text-white backdrop-blur-xl transition duration-300 hover:border-[#D4AF37] hover:bg-white/10">
Our Brands
</button>

</div>
</div>
</div>

{/* Decorative Blur */}

<div className="pointer-events-none absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-[#D4AF37]/5 blur-[170px]"/>

<div className="pointer-events-none absolute -right-36 bottom-10 h-[460px] w-[460px] rounded-full bg-white/5 blur-[220px]"/>

{/* Bottom Fade */}

<div className="absolute bottom-0 left-0 h-56 w-full bg-gradient-to-t from-[#111] via-[#111]/70 to-transparent"/>

</section>

);
}