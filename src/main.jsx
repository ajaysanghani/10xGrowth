import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import * as THREE from 'three';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ArrowRight, Menu, X, Sparkles, Orbit, Leaf, Layers3, BrainCircuit, Target, Workflow, Activity, Send, Zap, Check, Play, MessageCircle, BarChart3, Compass, Lightbulb, ChevronRight, Copy, RotateCcw } from 'lucide-react';
import './style.css';

gsap.registerPlugin(ScrollTrigger);

// Official 10xGrowth logo asset, linked directly from the live website's image element.
const LOGO = 'https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2Flogo.f55372cf.png&w=384';
const team = [
  {name:'Happy Ajay', role:'Growth Accelerator', img:'https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2Fceo.9c6c1a26.png&w=900'},
  {name:'David Wittenberg', role:'Chief Innovation Officer', img:'https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2Fdavid.bfadb200.jpeg&w=900'},
  {name:'Santosh Pawaskar', role:'Zoho Expert', img:'https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2Fsantosh.bd443d0f.jpeg&w=900'},
  {name:'Karan Grover', role:'Zoho & WhatsApp Expert', img:'https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2Fkaran.3fd35b7f.jpeg&w=900'},
  {name:'Parth Shah', role:'Performance Marketing', img:'https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2Fparth.eaab9df8.jpeg&w=900'},
  {name:'Spandana Reddy', role:'Insta Growth', img:'https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2Fspandana.76458601.png&w=900'}
];
const services = [
  ['01','Growth Operating System','A unified infrastructure that adapts and evolves with your scaling needs.',Orbit,'Connect the moving parts of your business into one operating rhythm.'],
  ['02','Innovation, Strategy & Leadership','Helping leaders make better decisions and act on them.',BrainCircuit,'Turn complex decisions into clear priorities, practical roadmaps and action.'],
  ['03','Zoho Business Operating System','Full-stack tech automation to streamline your entire business workflow.',Workflow,'Bring teams, data and customer workflows together with thoughtful automation.'],
  ['04','WhatsApp Growth Engine','Leverage high-intent conversational channels for exponential reach.',MessageCircle,'Create timely, relevant conversations across the customer journey.'],
  ['05','Revenue Focused Digital Marketing','Performance-led marketing strategies designed for maximum ROI.',Target,'Connect marketing activity to measurable demand and business outcomes.'],
  ['06','Instagram Brand Story','Narrative-driven visual branding that builds deep audience trust.',Layers3,'Build a recognisable presence through consistent storytelling and content.'],
  ['07','Growth Studio as a Service — GSaaS','Your dedicated innovation lab for continuous scaling and success.',Sparkles,'Access the right mix of specialist capability to move important initiatives forward.']
];
const clients = [
  ['PathCheck Foundation','https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2FPathCheck_Foundation_color_s+-1-.8e302012.png&w=256'],
  ['TeknoPoint','https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2FTeknoPoint.8e4f8e72.png&w=1080'],
  ['Travelpack','https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2FTravelpack_Black-removebg-preview.50bbfa25.png&w=640'],
  ['WGS','https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2FWGS_Logo.c6f6ef55.png&w=640'],
  ['Dun & Bradstreet','https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2Fdun-bradstreet-vector-logo.553efdc6.png&w=1200'],
  ['Global Ecovillage Network','https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2Fgen-logo-300x133-removebg-preview.94134743.png&w=384'],
  ['Bharat Forge','https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2Fbharatforge.44c621eb.png&w=256'],
  ['DEPT','https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2Fdept.64950c89.jpg&w=256'],
  ['Devi Sansthan','https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2Fdevi-sansthan.606831c6.png&w=256'],
  ['Fincare Small Finance Bank','https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2Fdownload-removebg-preview-1.b5d76fab.png&w=640'],
  ['Garware Technical Fibres','https://www.10xgrowth.com/_next/image?q=75&url=%2F_next%2Fstatic%2Fmedia%2Fgarware-technical.6b17d367.png&w=640']
];
const steps = [
  ['01','Discover','We deep dive into your business to identify bottlenecks and opportunities.',Compass],
  ['02','Strategize','Developing a custom roadmap tailored to your specific growth goals.',Lightbulb],
  ['03','Execute','Hands-on implementation of technology, teams, and processes.',Workflow],
  ['04','Optimize','Continuous data monitoring and refinement for maximum ROI.',Activity]
];
const palette = ['#54a64b','#4389c8','#ed514b','#f49a24'];

function BrandLogo({footer=false}) {
  const [failed,setFailed] = useState(false);
  return <a className={`brand-lockup ${footer?'footer-lockup':''}`} href="#top" aria-label="10xGrowth home">
    {!failed ? <img src={LOGO} alt="10xGrowth" onError={()=>setFailed(true)}/> : <><span className="brand-mark"><i/><i/><i/><i/></span><span className="brand-word">10xGrowth</span></>}
  </a>;
}

function Scene(){
 const mount=useRef(null);
 useEffect(()=>{
  const el=mount.current;if(!el)return;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(38,el.clientWidth/el.clientHeight,.1,100);camera.position.set(0,0,8.6);
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));renderer.setSize(el.clientWidth,el.clientHeight);renderer.setClearColor(0,0);
  el.appendChild(renderer.domElement);
  const root=new THREE.Group();scene.add(root);
  const coreGeo=new THREE.IcosahedronGeometry(1.28,5);
  const coreMat=new THREE.MeshPhysicalMaterial({color:0xfafbf8,metalness:.12,roughness:.16,transmission:.72,thickness:1.8,clearcoat:1,clearcoatRoughness:.08,transparent:true,opacity:.88});
  const core=new THREE.Mesh(coreGeo,coreMat);root.add(core);
  const wireGeo=new THREE.IcosahedronGeometry(1.34,2);
  const wire=new THREE.Mesh(wireGeo,new THREE.MeshBasicMaterial({color:0x6e7c83,wireframe:true,transparent:true,opacity:.13}));root.add(wire);
  const ringMats=palette.map(c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.72}));
  const rings=[];
  for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1.83+i*.15,.012,8,180),ringMats[i]);r.rotation.set(.7+i*.37,.35+i*.62,.18+i*.4);root.add(r);rings.push(r);}
  const count=950,positions=new Float32Array(count*3),colors=new Float32Array(count*3);
  const colorObjs=palette.map(c=>new THREE.Color(c));
  for(let i=0;i<count;i++){const rad=2.05+Math.random()*2.05,a=Math.random()*Math.PI*2,b=Math.acos(2*Math.random()-1);positions.set([rad*Math.sin(b)*Math.cos(a),rad*Math.sin(b)*Math.sin(a),rad*Math.cos(b)],i*3);const c=colorObjs[i%4];colors.set([c.r,c.g,c.b],i*3);}
  const particlesGeo=new THREE.BufferGeometry();particlesGeo.setAttribute('position',new THREE.BufferAttribute(positions,3));particlesGeo.setAttribute('color',new THREE.BufferAttribute(colors,3));
  const particles=new THREE.Points(particlesGeo,new THREE.PointsMaterial({size:.022,vertexColors:true,transparent:true,opacity:.68,sizeAttenuation:true}));root.add(particles);
  scene.add(new THREE.AmbientLight(0xffffff,1.8));
  const key=new THREE.PointLight(0xffffff,34);key.position.set(3,3,5);scene.add(key);
  const rim=new THREE.PointLight(0x4389c8,18);rim.position.set(-4,-2,1);scene.add(rim);
  let tx=0,ty=0,t=0,raf=0;
  const onMove=e=>{const r=el.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.42;ty=((e.clientY-r.top)/r.height-.5)*.3;};el.addEventListener('pointermove',onMove);
  const resize=()=>{const w=Math.max(1,el.clientWidth),h=Math.max(1,el.clientHeight);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);};
  const ro=new ResizeObserver(resize);ro.observe(el);
  const animate=()=>{raf=requestAnimationFrame(animate);t+=.004;root.rotation.y+=(tx-root.rotation.y)*.025;root.rotation.x+=(-ty-root.rotation.x)*.025;core.rotation.y+=.0012;wire.rotation.y-=.0008;rings.forEach((r,i)=>{r.rotation.z+=(i%2?-.0012:.0011);});particles.rotation.y=t*.12;root.position.y=Math.sin(t)*.055;renderer.render(scene,camera);};animate();
  return()=>{cancelAnimationFrame(raf);ro.disconnect();el.removeEventListener('pointermove',onMove);renderer.dispose();coreGeo.dispose();coreMat.dispose();wireGeo.dispose();particlesGeo.dispose();particles.material.dispose();ringMats.forEach(m=>m.dispose());if(renderer.domElement.parentNode===el)el.removeChild(renderer.domElement);};
 },[]);
 return <div className="scene" ref={mount} aria-label="Interactive multicolour 3D growth sculpture"/>;
}

function Header(){
 const [open,setOpen]=useState(false);
 const links=[['Ecosystem','#ecosystem'],['Our approach','#approach'],['Our story','#nature'],['People','#team'],['Growth tools','#tools']];
 return <header className="header"><BrandLogo/><nav className={open?'nav open':'nav'}>{links.map(([t,h])=><a key={t} href={h} onClick={()=>setOpen(false)}>{t}</a>)}<a className="nav-cta" href="#contact" onClick={()=>setOpen(false)}>Let's talk <ArrowUpRight size={16}/></a></nav><button className="menu" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button></header>;
}

function ServiceExplorer(){
 const [active,setActive]=useState(0);const item=services[active];const Icon=item[3];
 return <div className="services-layout"><div className="service-list">{services.map(([n,title,desc,ServiceIcon],i)=><button className={`service-row ${active===i?'selected':''}`} key={n} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} onClick={()=>setActive(i)}><span className="service-num">{n}</span><span className="service-title">{title}</span><ArrowUpRight className="service-arrow" size={18}/></button>)}</div><div className="service-detail"><div className="service-art"><div className="service-art-ring ring-one"/><div className="service-art-ring ring-two"/><div className="service-art-core"><Icon size={36} strokeWidth={1.35}/></div><span className="art-dot dot-green"/><span className="art-dot dot-blue"/><span className="art-dot dot-red"/></div><span className="eyebrow">CAPABILITY / {item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p><p className="service-extra">{item[4]}</p><a href="#contact" className="text-link">Explore this capability <ArrowUpRight size={15}/></a><div className="detail-index">0{active+1}<span> / 07</span></div></div></div>;
}

function GrowthTools(){
 const [tab,setTab]=useState('analyzer');const [industry,setIndustry]=useState('Professional services');const [challenge,setChallenge]=useState('Scaling revenue');const [goal,setGoal]=useState('Build a predictable growth engine');const [company,setCompany]=useState('');const [generated,setGenerated]=useState(false);const [copied,setCopied]=useState(false);
 const result=useMemo(()=>({title:challenge==='Scaling revenue'?'Build a connected revenue engine':challenge==='Operational complexity'?'Create one operating backbone':challenge==='Brand visibility'?'Turn attention into a brand advantage':'Align strategy with execution',desc:`For a ${industry.toLowerCase()} business${company?` like ${company}`:''} aiming to ${goal.toLowerCase()}, start by mapping the customer journey, identifying the highest-friction constraint, and connecting one measurable improvement to an accountable owner.`,actions:['Map the current customer and delivery journey','Choose one constraint with the greatest business impact','Connect the right people, process and technology','Review leading indicators and refine the next move'] }),[industry,challenge,goal,company]);
 const roadmap=[['DAYS 01–30','Diagnose & focus','Baseline the current position, map friction and choose the highest-value opportunity.'],['DAYS 31–60','Build & activate','Implement priority changes across the process, tools, messaging and team routines.'],['DAYS 61–90','Measure & improve','Review leading indicators, remove bottlenecks and set the next execution cycle.']];
 const copy=async()=>{try{await navigator.clipboard.writeText(`${result.title}\n${result.desc}\n${result.actions.map((a,i)=>`${i+1}. ${a}`).join('\n')}`);setCopied(true);setTimeout(()=>setCopied(false),1600);}catch{setCopied(false)}};
 return <section className="tools-section section-pad" id="tools"><div className="section-kicker reveal">06 — PRACTICAL GROWTH INTELLIGENCE</div><div className="section-heading reveal"><h2>Make the next move<br/><em>more intentional.</em></h2><p>Explore guided, frontend-only tools designed to help frame business questions and turn them into practical next steps.</p></div><div className="tools-shell reveal"><div className="tool-tabs"><button className={tab==='analyzer'?'active':''} onClick={()=>{setTab('analyzer');setGenerated(false)}}><BrainCircuit size={17}/> Business analyzer</button><button className={tab==='roadmap'?'active':''} onClick={()=>{setTab('roadmap');setGenerated(false)}}><Compass size={17}/> 90-day roadmap</button><button className={tab==='proposal'?'active':''} onClick={()=>{setTab('proposal');setGenerated(false)}}><Layers3 size={17}/> Proposal outline</button></div><div className="tool-content"><div className="tool-intro"><span className="tool-index">10X / LAB</span><h3>{tab==='analyzer'?'Understand the growth constraint.':tab==='roadmap'?'Turn ambition into a sequence.':'Start with a clear scope.'}</h3><p>{tab==='analyzer'?'Share a little context to create a structured starting-point assessment.':tab==='roadmap'?'A practical 30 / 60 / 90-day framework you can adapt to your business.':'Shape an initial proposal structure around the outcomes you want to achieve.'}</p><div className="tool-disclaimer"><Sparkles size={14}/> Interactive planning preview · No live AI connection</div></div><div className="tool-form"><label>BUSINESS / ORGANISATION<input value={company} onChange={e=>setCompany(e.target.value)} placeholder="Your business name (optional)"/></label><div className="tool-form-row"><label>INDUSTRY<select value={industry} onChange={e=>setIndustry(e.target.value)}><option>Professional services</option><option>SaaS / Technology</option><option>Consumer / D2C</option><option>Manufacturing</option><option>Education</option><option>Non-profit / Impact</option><option>Other</option></select></label><label>PRIMARY CHALLENGE<select value={challenge} onChange={e=>setChallenge(e.target.value)}><option>Scaling revenue</option><option>Building a sales engine</option><option>Operational complexity</option><option>Brand visibility</option><option>Technology & automation</option></select></label></div><label>WHAT DOES SUCCESS LOOK LIKE?<select value={goal} onChange={e=>setGoal(e.target.value)}><option>Build a predictable growth engine</option><option>Improve profitability and efficiency</option><option>Enter new markets</option><option>Build a stronger brand</option><option>Automate business operations</option></select></label><button className="button button-primary full" onClick={()=>setGenerated(true)}>{tab==='analyzer'?'Generate business snapshot':tab==='roadmap'?'Build my 90-day roadmap':'Create proposal outline'} <ArrowUpRight size={16}/></button></div></div>{generated&&<div className="tool-result"><div className="result-heading"><div><span className="eyebrow">YOUR WORKING DRAFT</span><h3>{tab==='roadmap'?'A focused 90-day sequence':tab==='proposal'?'Proposal starting structure':result.title}</h3></div><button className="copy-button" onClick={copy}><Copy size={14}/>{copied?'Copied':'Copy outline'}</button></div>{tab==='roadmap'?<div className="roadmap-grid">{roadmap.map(([period,title,desc],i)=><article className="roadmap-card" key={period}><span>{period}</span><b>{title}</b><p>{desc}</p><small>Milestone {i+1} · Review progress and ownership</small></article>)}</div>:tab==='proposal'?<div className="proposal-grid">{['Business objectives','Current challenges','Recommended approach','Technology & deliverables','Timeline & milestones','Success measures'].map((x,i)=><div key={x}><span>0{i+1}</span><b>{x}</b><p>{i===0?goal:i===1?challenge:'Define scope, owners, dependencies and review points with the client.'}</p></div>)}</div>:<><p className="result-desc">{result.desc}</p><div className="action-list">{result.actions.map((a,i)=><div key={a}><span>0{i+1}</span>{a}<Check size={15}/></div>)}</div></>}</div>}</div><p className="tools-footnote">These tools generate illustrative planning prompts locally in your browser. They do not provide professional advice, verify company data, or connect to an AI service.</p></section>;
}

function GrowthAdvisor(){
 const [open,setOpen]=useState(false);const [message,setMessage]=useState('');const [history,setHistory]=useState([{from:'advisor',text:'Hello! I’m the 10xGrowth Advisor preview. What growth challenge are you thinking about today?'}]);const [typing,setTyping]=useState(false);const end=useRef(null);
 useEffect(()=>{end.current?.scrollIntoView({behavior:'smooth'})},[history,typing,open]);
 const send=()=>{const q=message.trim();if(!q)return;setHistory(h=>[...h,{from:'user',text:q}]);setMessage('');setTyping(true);window.setTimeout(()=>{const lower=q.toLowerCase();let answer='A useful starting point is to define the outcome, map the current process, identify the biggest constraint, and agree on one measurable next action. 10xGrowth brings strategy, technology and execution together around that work.';if(lower.includes('zoho')||lower.includes('automation'))answer='Start by mapping the customer and team workflows before choosing automation. Identify where information is duplicated, delayed or lost, then prioritise a connected CRM and operating workflow with clear ownership.';else if(lower.includes('marketing')||lower.includes('brand'))answer='Begin with audience clarity and a consistent brand story. Connect content, channel strategy and conversion paths, then review qualified enquiries and business outcomes rather than reach alone.';else if(lower.includes('sales')||lower.includes('revenue'))answer='Map the full path from first touch to closed business. Look for friction in lead response, qualification, follow-up and conversion, then choose one stage to improve and measure.';setHistory(h=>[...h,{from:'advisor',text:answer}]);setTyping(false)},700)};
 return <><button className="advisor-launch" onClick={()=>setOpen(!open)} aria-label="Open Growth Advisor">{open?<X size={20}/>:<MessageCircle size={20}/>}<span>{open?'Close':'Growth Advisor'}</span></button>{open&&<aside className="chat-panel"><div className="chat-head"><div className="chat-avatar"><Sparkles size={17}/></div><div><b>10xGrowth Advisor</b><small><i/> Interactive preview</small></div><button onClick={()=>setHistory([{from:'advisor',text:'Chat cleared. What would you like to explore?'}])} aria-label="Clear conversation"><RotateCcw size={15}/></button></div><div className="chat-body">{history.map((m,i)=><div key={i} className={`chat-message ${m.from}`}>{m.text}</div>)}{typing&&<div className="typing"><i/><i/><i/></div>}<div ref={end}/></div><div className="chat-suggestions">{['Improve sales follow-up','Automate with Zoho','Grow brand visibility'].map(x=><button key={x} onClick={()=>{setMessage(x)}}>{x}</button>)}</div><form className="chat-input" onSubmit={e=>{e.preventDefault();send()}}><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Ask about business growth…"/><button aria-label="Send message"><Send size={17}/></button></form><small className="chat-note">Demo responses only · No live AI model connected</small></aside>}</>;
}

function ContactForm(){
 const [sent,setSent]=useState(false);
 return <form className="contact-form" onSubmit={e=>{e.preventDefault();setSent(true)}}><div className="form-title"><span>START A CONVERSATION</span><ArrowUpRight size={18}/></div><label>Your name<input required placeholder="How should we address you?"/></label><label>Email address<input required type="email" placeholder="you@company.com"/></label><label>Phone <span className="optional">(optional)</span><input type="tel" placeholder="+91"/></label><label>What would you like to explore?<textarea rows="3" placeholder="Tell us a little about your business and ambitions…"/></label><button className="button button-primary full" type="submit">{sent?'Enquiry prepared':'Send message'} <Send size={15}/></button><small>{sent?'Frontend preview only. No message has been sent or stored.':'This form is a frontend demonstration. Connect a form service to receive submissions.'}</small></form>;
}

function App(){
 const [activeSlide,setActiveSlide]=useState(0);
 useEffect(()=>{
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenis,raf=0;
  if(!reduce){lenis=new Lenis({duration:1.05,smoothWheel:true});const tick=t=>{lenis.raf(t);raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);lenis.on('scroll',ScrollTrigger.update);gsap.ticker.lagSmoothing(0);}
  const ctx=gsap.context(()=>{if(!reduce)gsap.utils.toArray('.reveal').forEach(el=>gsap.fromTo(el,{y:28,opacity:0},{y:0,opacity:1,duration:.78,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}}));});
  return()=>{cancelAnimationFrame(raf);lenis?.destroy();ctx.revert();ScrollTrigger.getAll().forEach(t=>t.kill());};
 },[]);
 return <><Header/><main id="top">
  <section className="hero"><div className="hero-grid"/><div className="hero-copy"><div className="eyebrow reveal"><span className="eyebrow-line"/> YOUR GROWTH PARTNER</div><h1 className="reveal">Where vision<br/>meets <span>execution.</span></h1><p className="hero-lead reveal">What if scaling felt less like a leap<br className="desktop"/> and more like a system?</p><p className="hero-sub reveal">We connect vision to real outcomes — integrating strategy, technology, and growth into one system built to scale.</p><div className="hero-actions reveal"><a className="button button-primary" href="#contact">Start growing <ArrowUpRight size={17}/></a><a className="text-link" href="#ecosystem">Explore the ecosystem <ArrowRight size={16}/></a></div><div className="hero-proof"><span><i/> STRATEGY</span><span><i/> TECHNOLOGY</span><span><i/> GROWTH</span></div></div><div className="hero-art"><div className="hero-orbit-label label-a">01 / STRATEGY</div><div className="hero-orbit-label label-b">02 / SYSTEMS</div><div className="hero-orbit-label label-c">03 / MOMENTUM</div><Scene/><div className="hero-art-caption"><span>FIG. 01</span><span>AN ECOSYSTEM IN MOTION</span></div></div><div className="hero-bottom"><span>INDEPENDENT THINKING. CONNECTED EXECUTION.</span><a href="#audience">SCROLL TO EXPLORE <span>↓</span></a></div><div className="hero-color-bar"><i/><i/><i/><i/></div></section>
  <section className="audience section-pad" id="audience"><div className="section-kicker reveal">01 — WHO WE WORK WITH</div><div className="audience-row reveal"><h2>Built for people<br/>building <em>what’s next.</em></h2><div className="audience-list">{['Entrepreneurs & Founders','Professionals & CXOs','Investors','Experts & Talent'].map((x,i)=><div className="audience-item" key={x}><span>0{i+1}</span>{x}<ArrowUpRight size={17}/></div>)}</div></div></section>
  <section className="trust section-pad"><div className="trust-top"><span className="section-kicker">IN GOOD COMPANY</span><p>Trusted by industry leaders</p></div><div className="client-track">{[...clients,...clients].map(([name,src],i)=><span className="client-logo" key={`${name}-${i}`}><img src={src} alt={name} loading="lazy"/></span>)}</div></section>
  <section className="ecosystem section-pad" id="ecosystem"><div className="section-kicker reveal">02 — THE GROWTH ECOSYSTEM</div><div className="section-heading reveal"><h2>One ecosystem.<br/><em>Many ways forward.</em></h2><p>A comprehensive suite of interconnected services designed to amplify your market presence and revenue.</p></div><ServiceExplorer/></section>
  <section className="process section-pad" id="approach"><div className="section-kicker reveal">03 — OUR PROCESS</div><div className="section-heading reveal"><h2>From vision<br/>to <em>reality.</em></h2><p>Progress isn't a single leap. It's a deliberate sequence of insight, action and refinement.</p></div><div className="process-grid">{steps.map(([n,t,d,Icon])=><article className="process-card reveal" key={n}><div className="process-top"><span>{n}</span><div className="process-icon"><Icon size={23}/></div></div><h3>{t}</h3><p>{d}</p><div className="process-line"/></article>)}</div></section>
  <section className="nature section-pad" id="nature"><div className="nature-visual"><img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1800&q=85" alt="Sunlight moving through a thriving forest" loading="lazy"/><div className="nature-overlay"/><div className="nature-stamp"><Leaf size={22}/><span>GROWTH, IN<br/>ITS NATURE</span></div><div className="nature-image-note">ADAPT · CONNECT · EVOLVE</div></div><div className="nature-copy reveal"><div className="section-kicker">04 — OUR POINT OF VIEW</div><h2>Inspired by nature.<br/><em>Data driven.</em></h2><p>Nature doesn't rush. It doesn't force. It adapts efficiently to its environment. We apply these same biological principles to business growth.</p><ul><li><span>01</span>Adaptive strategies that evolve with market changes</li><li><span>02</span>Resource-efficient scaling — doing more with less</li><li><span>03</span>Symbiotic partnerships that create mutual value</li></ul><a className="text-link" href="#contact">Grow with intention <ArrowUpRight size={16}/></a></div></section>
  <GrowthTools/>
  <section className="team section-pad" id="team"><div className="section-kicker reveal">07 — THE PEOPLE BEHIND THE PROGRESS</div><div className="section-heading reveal"><h2>Good work is<br/><em>always human.</em></h2><p>A multidisciplinary team bringing strategy, innovation, technology and execution together.</p></div><div className="team-grid">{team.map((p,i)=><article className="team-card reveal" key={p.name}><div className="team-photo">{p.img?<img src={p.img} alt={p.name} loading="lazy" onError={e=>{e.currentTarget.style.display='none'}}/>:<div className="initials">{p.name.split(' ').map(x=>x[0]).join('')}</div>}<span className="team-number">0{i+1}</span><a href="#contact" aria-label={`Contact about ${p.name}`}><ArrowUpRight/></a></div><h3>{p.name}</h3><p>{p.role}</p></article>)}</div></section>
  <section className="ecosystem-cta section-pad"><div className="cta-orbit"><span/><span/><span/><b>10x</b></div><div className="cta-copy"><span className="eyebrow">THE PROSPERITY ECOSYSTEM</span><h2>Co-create the future.<br/><em>Advance together.</em></h2><p>Building the future of collective prosperity through innovation, community, and selfless service. Join our ecosystem of platforms.</p><a href="https://sasarjan.com" target="_blank" rel="noreferrer" className="text-link">Explore the ecosystem <ArrowUpRight size={16}/></a></div></section>
  <section className="contact section-pad" id="contact"><div className="contact-glow"/><div className="section-kicker reveal">08 — THE NEXT MOVE</div><div className="contact-layout"><div className="contact-copy reveal"><h2>Let's grow<br/><em>together.</em></h2><p>Ready to transform your business? Send us a message and our team will analyze your current ecosystem.</p><div className="contact-details"><a href="mailto:info@10xgrowth.com">info@10xgrowth.com <ArrowUpRight size={15}/></a><a href="https://wa.me/919820020753" target="_blank" rel="noreferrer">+91 98200 20753 <ArrowUpRight size={15}/></a></div></div><ContactForm/></div></section>
 </main><footer className="footer"><div className="footer-main"><div className="footer-brand"><BrandLogo footer/><p>Building the future of collective prosperity through innovation, community, and selfless service. Join our ecosystem of platforms.</p></div><div><span className="footer-label">EXPLORE</span><a href="#ecosystem">Services</a><a href="#approach">Process</a><a href="#nature">Why us</a><a href="#team">Team</a><a href="#tools">Growth tools</a></div><div><span className="footer-label">OUR ECOSYSTEM</span><a href="https://sasarjan.com" target="_blank" rel="noreferrer">SaSarjan ↗</a><a href="https://www.sevapremi.com" target="_blank" rel="noreferrer">SevaPremi ↗</a><a href="https://www.10xgrowth.com">10xGrowth ↗</a><a href="https://talentexcel.com" target="_blank" rel="noreferrer">TalentExcel ↗</a></div><div><span className="footer-label">CONNECT</span><a href="mailto:info@10xgrowth.com">info@10xgrowth.com</a><a href="https://wa.me/919820020753">+91 98200 20753</a></div></div><div className="footer-bottom"><span>© 2026 10xGrowth. Part of the global Prosperity Ecosystem.</span><span>DESIGNED FOR COMPOUNDING IMPACT.</span><div><a href="https://www.10xgrowth.com/privacy">Privacy policy</a><a href="https://www.10xgrowth.com/terms">Terms of service</a></div></div></footer><GrowthAdvisor/></>;
}

createRoot(document.getElementById('root')).render(<App/>);
