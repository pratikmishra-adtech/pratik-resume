

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight, BarChart3, BriefcaseBusiness, Check, ChevronDown,
  CircleDollarSign, Gamepad2, Globe2, Handshake, Mail, MapPin,
  Menu, Target, TrendingUp, Users, X, Zap, Layers3
} from "lucide-react";
import { Analytics } from '@vercel/analytics/react';


const metrics = [
  { value: "$3M+", label: "Revenue scaled", detail: "Across eight APAC client accounts at iion", icon: CircleDollarSign },
  { value: "50%+", label: "Revenue growth", detail: "Commercial growth delivered at iion", icon: TrendingUp },
  { value: "90%", label: "Client retention", detail: "Driven by proactive account leadership", icon: Users },
  { value: "15+", label: "Demand partnerships", detail: "New partnerships built across APAC", icon: Handshake },
  { value: "$100K+", label: "Roblox activations", detail: "Immersive brand activations across SEA", icon: Gamepad2 },
  { value: "124%", label: "Target achieved", detail: "Revenue target performance at Times OOH", icon: Target },
];

const revenueViews = {
  Revenue: {
    value: "$3M+",
    label: "Revenue scaled at iion",
    bars: [
      { label: "iion growth", value: 50, display: "+50%" },
      { label: "AdColony growth", value: 40, display: "+40%" },
      { label: "Times OOH target", value: 100, display: "124%" },
    ],
  },
  Retention: {
    value: "90%",
    label: "Client retention",
    bars: [
      { label: "Retention", value: 90, display: "90%" },
      { label: "Client satisfaction growth", value: 25, display: "+25%" },
      { label: "APAC accounts", value: 80, display: "8 managed" },
    ],
  },
  Partnerships: {
    value: "15+",
    label: "New demand-side partnerships",
    bars: [
      { label: "Demand partnerships", value: 88, display: "15+" },
      { label: "New OOH clients", value: 65, display: "10" },
      { label: "APAC coverage", value: 82, display: "Multi-market" },
    ],
  },
  Performance: {
    value: "+35%",
    label: "Engagement improvement",
    bars: [
      { label: "Engagement", value: 70, display: "+35%" },
      { label: "CTR", value: 55, display: "+20%" },
      { label: "Revenue growth", value: 88, display: "+50%" },
    ],
  },
};
const platforms = [
  { name: "DV360", score: 94, group: "Buying" },
  { name: "The Trade Desk", score: 91, group: "Buying" },
  { name: "Google Ad Manager", score: 89, group: "Ad serving" },
  { name: "PubMatic", score: 84, group: "Supply" },
  { name: "Magnite", score: 82, group: "Supply" },
  { name: "Roblox / In-game", score: 95, group: "Emerging media" },
  { name: "CTV & Rewarded Video", score: 90, group: "Formats" },
];

const career = [
  { company: "iion", role: "Senior Advertiser Success Lead", period: "2023 – Present", impact: "$3M+ scaled · 50%+ growth · 90% retention", points: ["Led campaigns for Xbox, Lenovo and Uber across APAC", "Built 15+ demand-side partnerships", "Led $100K+ Roblox SEA activations"] },
  { company: "AdColony", role: "Strategy Manager", period: "2019 – 2023", impact: "40% APAC revenue growth", points: ["Expanded gaming and non-gaming verticals", "Delivered rewarded video, playable and CTV campaigns", "Activated through DV360 and The Trade Desk"] },
  { company: "Prime Focus Technologies", role: "Manager, Brand Services", period: "2018 – 2019", impact: "100% revenue target achievement", points: ["Monetised digital films and TV commercials", "Linked asset monetisation with programmatic distribution"] },
  { company: "Times OOH", role: "Revenue Manager", period: "2016 – 2017", impact: "124% of target · +10% Mumbai share", points: ["Pioneered programmatic DOOH campaigns", "Acquired 10 clients through tailored OOH solutions"] },
  { company: "Rediffusion Y&R · GroupM", role: "Digital Strategy & Media Planning", period: "Earlier roles", impact: "Tata Group · Colgate · P&G", points: ["Built foundations in agency strategy, planning and client service"] },
];

const clientCategories = {
  "Technology & Gaming": {
    brands: ["Xbox", "Lenovo"],
    kpis: ["Awareness", "Audience engagement", "Product consideration"],
    solutions: ["Gaming media", "Rich media", "Audience-led programmatic activation"],
  },
  "FMCG & Consumer": {
    brands: ["Coca-Cola", "Unilever", "Perfetti", "Colgate", "P&G"],
    kpis: ["Incremental reach", "Video completion", "Brand lift"],
    solutions: ["Programmatic video", "CTV", "Rewarded video", "High-impact display"],
  },
  Entertainment: {
    brands: ["Netflix"],
    kpis: ["Reach", "Content discovery", "Consideration"],
    solutions: ["Premium video", "Sequential messaging", "Audience targeting"],
  },
  "Healthcare & Nutrition": {
    brands: ["Pediasure"],
    kpis: ["Awareness", "Education", "Qualified reach"],
    solutions: ["Contextual targeting", "Video storytelling", "Measurement-led activation"],
  },
  Mobility: {
    brands: ["Uber"],
    kpis: ["Market reach", "Engagement", "Campaign efficiency"],
    solutions: ["Regional audience strategy", "Programmatic activation", "Ongoing optimisation"],
  },
  Enterprise: {
    brands: ["Tata Group"],
    kpis: ["Brand reach", "Consideration", "Cross-channel consistency"],
    solutions: ["Digital strategy", "Media planning", "Cross-channel activation"],
  },
};

const kpiFramework = [
  { kpi: "Awareness", solution: "Video, CTV and high-impact display" },
  { kpi: "Reach", solution: "PMPs, cross-screen and programmatic video" },
  { kpi: "Engagement", solution: "Playables, rich media and gaming activations" },
  { kpi: "Consideration", solution: "Interactive formats and sequential messaging" },
  { kpi: "Performance", solution: "Audience targeting, optimisation and measurement" },
  { kpi: "Brand lift", solution: "Premium inventory and attention-led formats" },
];


const hireReasons = [
  { title: "Commercial ownership", proof: "$3M+ scaled, 50%+ growth and repeated target achievement.", icon: CircleDollarSign },
  { title: "Client leadership", proof: "90% retention with proactive account management across APAC.", icon: Users },
  { title: "Platform fluency", proof: "Hands-on knowledge across DSPs, SSPs, ad serving and deal strategy.", icon: Layers3 },
  { title: "Emerging media", proof: "$100K+ Roblox activations plus CTV, playables and rewarded video.", icon: Zap },
];


function MetricCard({ metric, index }) {
  const Icon = metric.icon;
  const [open, setOpen] = useState(false);
  return (
    <motion.button initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .05 }} onClick={() => setOpen(!open)} aria-expanded={open}
      className="group rounded-3xl border border-white/10 bg-white/[.035] p-6 text-left transition hover:-translate-y-1 hover:border-lime-300/40">
      <div className="flex justify-between"><Icon className="text-lime-300" size={20}/><ArrowUpRight className="text-zinc-600 group-hover:text-lime-300" size={17}/></div>
      <div className="mt-8 text-4xl font-semibold tracking-[-.05em]">{metric.value}</div>
      <div className="mt-2 text-sm text-zinc-300">{metric.label}</div>
      <AnimatePresence>{open && <motion.p initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden pt-4 text-xs leading-5 text-zinc-500">{metric.detail}</motion.p>}</AnimatePresence>
    </motion.button>
  );
}

export default function InteractiveResume() {
  const [dashboard, setDashboard] = useState("Revenue");
  const [activeCareer, setActiveCareer] = useState(0);
  const [activeClientCategory, setActiveClientCategory] = useState("Technology & Gaming");
  const [mobileNav, setMobileNav] = useState(false);
  const nav = ["Dashboard", "Platforms", "Experience", "Clients", "Ecosystem", "Fit"];


  return (
    <div className="min-h-screen bg-[#07080a] text-zinc-100 selection:bg-lime-300 selection:text-black">
      <div className="pointer-events-none fixed inset-0 opacity-60" style={{backgroundImage:"linear-gradient(rgba(255,255,255,.018) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.018) 1px,transparent 1px),radial-gradient(circle at 12% 5%,rgba(163,230,53,.12),transparent 26%)",backgroundSize:"42px 42px,42px 42px,auto"}}/>


      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#07080a]/95 shadow-lg shadow-black/20 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="text-lg font-semibold">Pratik Mishra<span className="text-lime-300">.</span></a>
          <div className="hidden gap-6 text-xs uppercase tracking-wider text-zinc-500 md:flex">{nav.map(n=><a key={n} href={`#${n.toLowerCase()}`} className="hover:text-white">{n}</a>)}</div>
          <div className="flex items-center gap-3"><a href="https://www.linkedin.com/in/pratikmishra/" target="_blank" rel="noopener noreferrer" className="hidden rounded-full bg-lime-300 px-4 py-2 text-sm font-semibold text-black transition hover:bg-lime-200 sm:block">LinkedIn</a><button onClick={()=>setMobileNav(!mobileNav)} className="rounded-full border border-white/10 p-2 md:hidden">{mobileNav?<X size={18}/>:<Menu size={18}/>}</button></div>
        </nav>
        <AnimatePresence>{mobileNav&&<motion.div initial={{height:0}} animate={{height:"auto"}} exit={{height:0}} className="overflow-hidden border-t border-white/10"><div className="flex flex-col px-5 py-4">{nav.map(n=><a onClick={()=>setMobileNav(false)} key={n} href={`#${n.toLowerCase()}`} className="py-3 text-sm text-zinc-300">{n}</a>)}</div></motion.div>}</AnimatePresence>
      </header>

      <main id="top" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 pt-20">
        <section className="grid min-h-[84vh] items-center gap-12 py-16 lg:grid-cols-[1.35fr_.65fr]">
          <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
            <p className="mb-5 text-xs uppercase tracking-[.2em] text-lime-300">10+ years across AdTech, media and client growth</p>
            <h1 className="max-w-5xl text-5xl font-semibold leading-[.96] tracking-[-.055em] sm:text-7xl lg:text-[5.5rem]">Revenue-led <span className="text-lime-300">AdTech and Client Solutions leader</span> across APAC.</h1>
            <p className="mt-7 max-w-2xl text-lg leading-7 text-zinc-400">I grow strategic accounts, build agency and platform partnerships, and turn complex programmatic and emerging-media capabilities into measurable client outcomes.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#dashboard" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black">Explore business impact <ArrowUpRight size={16}/></a>
              <a href="/Resume%20-%20Pratik%20Mishra.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-lime-300 px-5 py-3 text-sm font-semibold text-black">Download Resume</a>
              <a href="mailto:pratikmishra16@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm"><Mail size={16}/> Email me</a>
            </div>
          </motion.div>
          <div className="rounded-[2rem] border border-white/10 bg-black/30 p-6 shadow-2xl">
            <div className="flex items-center justify-between text-sm text-zinc-400"><span className="flex items-center gap-2"><MapPin size={15}/> Mumbai · APAC</span><span className="flex items-center gap-2 text-xs text-lime-300"><span className="h-2 w-2 animate-pulse rounded-full bg-lime-300"/>Open to roles</span></div>
            <div className="my-6 h-px bg-white/10"/>
            <p className="text-xs uppercase tracking-[.18em] text-zinc-600">Ideal role fit</p>
            <div className="mt-4 space-y-2">{["Digital Ad Sales", "Account Management", "Client Solutions", "Agency Partnerships"].map((x,i)=><motion.div initial={{x:15,opacity:0}} animate={{x:0,opacity:1}} transition={{delay:.14+i*.08}} key={x} className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[.03] px-4 py-3 text-sm"><span>{x}</span><Check size={15} className="text-lime-300"/></motion.div>)}</div>
            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs uppercase tracking-[.18em] text-zinc-600">Direct contact</p>
              <a href="tel:+919920912229" className="mt-3 block text-sm text-zinc-300 transition hover:text-lime-300">+91 99209 12229</a>
              <a href="mailto:pratikmishra16@gmail.com" className="mt-2 block text-sm text-zinc-300 transition hover:text-lime-300">pratikmishra16@gmail.com</a>
              <a href="https://www.linkedin.com/in/pratikmishra/" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-sm text-lime-300">LinkedIn profile <ArrowUpRight size={14}/></a>
            </div>
          </div>
        </section>

        <section id="dashboard" className="scroll-mt-20 border-t border-white/10 py-24">
          <p className="text-sm font-semibold uppercase tracking-[.2em] text-lime-100">Executive dashboard</p><h2 className="mt-3 text-4xl font-semibold tracking-[-.04em]">Commercial performance, without the résumé fluff.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{metrics.map((m,i)=><MetricCard key={m.label} metric={m} index={i}/>)}</div>
          <div className="mt-5 rounded-[2rem] border border-white/10 bg-[#0d0f12] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><div><p className="text-xs uppercase tracking-[.18em] text-zinc-500">Performance explorer</p><p className="mt-2 text-sm text-zinc-400">Switch the lens to review business outcomes.</p></div><div className="flex flex-wrap gap-2">{Object.keys(revenueViews).map(v=><button key={v} onClick={()=>setDashboard(v)} className={`rounded-full px-3 py-2 text-xs ${dashboard===v?"bg-lime-300 text-black":"border border-white/10 text-zinc-400"}`}>{v}</button>)}</div></div>
            <AnimatePresence mode="wait"><motion.div key={dashboard} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="mt-10 grid gap-10 lg:grid-cols-[.55fr_1.45fr]"><div><div className="text-6xl font-semibold tracking-[-.06em] text-lime-300">{revenueViews[dashboard].value}</div><p className="mt-3 text-zinc-400">{revenueViews[dashboard].label}</p></div><div className="space-y-6">{revenueViews[dashboard].bars.map((b,i)=><div key={b.label}><div className="mb-2 flex justify-between text-sm"><span className="text-zinc-400">{b.label}</span><span>{b.display}</span></div><div className="h-2 overflow-hidden rounded-full bg-white/5"><motion.div initial={{width:0}} animate={{width:`${b.value}%`}} transition={{duration:.65,delay:i*.08}} className="h-full rounded-full bg-gradient-to-r from-lime-400 to-lime-200"/></div></div>)}</div></motion.div></AnimatePresence>
          </div>
        </section>

        <section id="platforms" className="scroll-mt-20 border-t border-white/10 py-24">
          <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="text-sm font-semibold uppercase tracking-[.2em] text-lime-100">Platform heatmap</p><h2 className="mt-3 text-4xl font-semibold tracking-[-.04em]">Fluent across the AdTech stack.</h2><p className="mt-5 max-w-md text-sm leading-6 text-zinc-500">Buying, supply, ad serving, measurement and high-attention formats connected to commercial solutions.</p></div><div className="rounded-[2rem] border border-white/10 bg-white/[.025] p-6 sm:p-8"><div className="mb-6 flex items-center justify-between text-xs uppercase tracking-wider text-zinc-600"><span>Platform</span><span>Experience depth</span></div><div className="space-y-6">{platforms.map((p,i)=><div key={p.name}><div className="mb-2 flex items-end justify-between"><div><p className="text-sm">{p.name}</p><p className="text-[10px] uppercase tracking-wider text-zinc-600">{p.group}</p></div><span className="text-xs text-zinc-500">{p.score}/100</span></div><div className="h-2 overflow-hidden rounded-full bg-white/5"><motion.div initial={{width:0}} whileInView={{width:`${p.score}%`}} viewport={{once:true}} transition={{duration:.7,delay:i*.06}} className="h-full bg-lime-300"/></div></div>)}</div></div></div>
        </section>

        <section id="experience" className="scroll-mt-20 border-t border-white/10 py-24">
          <p className="text-sm font-semibold uppercase tracking-[.2em] text-lime-100">Career graph</p><h2 className="mt-3 text-4xl font-semibold tracking-[-.04em]">From media planning to APAC revenue leadership.</h2>
          <div className="mt-10 overflow-x-auto pb-3"><div className="flex min-w-[760px] items-center">{career.map((job,i)=><React.Fragment key={job.company}><button onClick={()=>setActiveCareer(i)} className="group text-left"><span className={`block h-4 w-4 rounded-full border-4 ${activeCareer===i?"border-lime-300 bg-lime-300 shadow-[0_0_18px_#a3e635]":"border-zinc-700 bg-zinc-900"}`}/><p className={`mt-3 text-sm ${activeCareer===i?"text-white":"text-zinc-500"}`}>{job.company}</p><p className="mt-1 text-xs text-zinc-700">{job.period}</p></button>{i<career.length-1&&<div className="mx-5 h-px min-w-16 flex-1 bg-white/10"/>}</React.Fragment>)}</div></div>
          <AnimatePresence mode="wait"><motion.article key={activeCareer} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="mt-8 grid gap-8 rounded-[2rem] border border-white/10 bg-white/[.03] p-7 lg:grid-cols-[.8fr_1.2fr]"><div><BriefcaseBusiness className="text-lime-300"/><p className="mt-7 text-sm text-zinc-500">{career[activeCareer].period}</p><h3 className="mt-2 text-3xl font-semibold">{career[activeCareer].role}</h3><p className="mt-2 text-lime-300">{career[activeCareer].company}</p></div><div><div className="rounded-2xl bg-lime-300 p-5 text-black"><p className="text-xs font-semibold uppercase tracking-wider">Commercial result</p><p className="mt-2 text-xl font-semibold">{career[activeCareer].impact}</p></div><ul className="mt-6 space-y-3">{career[activeCareer].points.map(p=><li key={p} className="flex gap-3 text-sm leading-6 text-zinc-400"><Check className="mt-1 shrink-0 text-lime-300" size={15}/>{p}</li>)}</ul></div></motion.article></AnimatePresence>
        </section>

        <section id="clients" className="scroll-mt-20 border-t border-white/10 py-24">
          <p className="text-sm font-semibold uppercase tracking-[.2em] text-lime-100">Cross-industry client solutions</p>
          <h2 className="mt-3 max-w-4xl text-4xl font-semibold tracking-[-.04em]">Curating media solutions around each client’s category, audience and KPI for success.</h2>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-zinc-500">Experience across technology, gaming, FMCG, entertainment, healthcare, mobility and enterprise brands.</p>
          <div className="mt-10 grid gap-5 lg:grid-cols-[.65fr_1.35fr]">
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">{Object.keys(clientCategories).map(category=><button key={category} onClick={()=>setActiveClientCategory(category)} className={`rounded-2xl border px-5 py-4 text-left text-sm transition ${activeClientCategory===category?"border-lime-300/40 bg-lime-300/[.07] text-white":"border-white/10 text-zinc-500 hover:text-white"}`}>{category}</button>)}</div>
            <AnimatePresence mode="wait"><motion.div key={activeClientCategory} initial={{opacity:0,x:10}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-10}} className="rounded-[2rem] border border-white/10 bg-white/[.03] p-7 sm:p-9">
              <Globe2 className="text-lime-300"/><h3 className="mt-7 text-3xl font-semibold">{activeClientCategory}</h3>
              <div className="mt-6 flex flex-wrap gap-2">{clientCategories[activeClientCategory].brands.map(brand=><span key={brand} className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm">{brand}</span>)}</div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-5"><p className="text-xs uppercase tracking-wider text-zinc-600">KPIs for success</p><div className="mt-4 space-y-2">{clientCategories[activeClientCategory].kpis.map(kpi=><p key={kpi} className="flex gap-2 text-sm text-zinc-300"><Check size={15} className="mt-0.5 text-lime-300"/>{kpi}</p>)}</div></div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-5"><p className="text-xs uppercase tracking-wider text-zinc-600">Curated solutions</p><div className="mt-4 space-y-2">{clientCategories[activeClientCategory].solutions.map(solution=><p key={solution} className="flex gap-2 text-sm text-zinc-300"><ArrowUpRight size={15} className="mt-0.5 text-lime-300"/>{solution}</p>)}</div></div>
              </div>
            </motion.div></AnimatePresence>
          </div>
          <div className="mt-6 rounded-[2rem] border border-white/10 bg-[#0d0f12] p-6 sm:p-8"><p className="text-xs uppercase tracking-[.18em] text-lime-300">KPI-to-solution framework</p><div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">{kpiFramework.map(item=><div key={item.kpi} className="rounded-2xl border border-white/10 bg-white/[.03] p-5"><p className="font-medium">{item.kpi}</p><p className="mt-2 text-sm leading-6 text-zinc-500">{item.solution}</p></div>)}</div></div>
        </section>

        <section id="ecosystem" className="scroll-mt-20 border-t border-white/10 py-24">
          <p className="text-sm font-semibold uppercase tracking-[.2em] text-lime-100">AdTech ecosystem expertise</p>
          <h2 className="mt-3 max-w-4xl text-4xl font-semibold tracking-[-.04em]">Connecting advertisers, agencies, buying platforms, supply partners and measurement.</h2>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-zinc-500">Commercial and client-solutions experience across the programmatic value chain, from strategy and deal design through activation, optimisation and measurement.</p>
          <div className="mt-10 space-y-3 rounded-[2rem] border border-white/10 bg-white/[.025] p-6 sm:p-8">
            {[
              ["Advertisers & Brands", ["Technology", "FMCG", "Entertainment", "Healthcare", "Mobility"]],
              ["Agency Partners", ["Holding companies", "Independent agencies", "Regional teams"]],
              ["DSPs", ["DV360", "The Trade Desk", "Yahoo DSP", "Amazon DSP", "Xandr"]],
              ["SSPs", ["Magnite", "PubMatic", "Equativ", "Xandr Curate"]],
              ["Inventory & Formats", ["Gaming", "CTV", "DOOH", "Premium publishers", "Rewarded video", "Playables"]],
              ["Ad Serving & Measurement", ["Google Ad Manager", "CM360", "IAS", "DoubleVerify", "Nielsen", "Identity & Attribution"]],
            ].map(([title,items],index)=><React.Fragment key={title}><motion.div initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:index*.06}} className="grid gap-4 rounded-2xl border border-white/10 bg-black/20 p-5 md:grid-cols-[.35fr_1fr]"><p className="font-medium text-lime-300">{title}</p><div className="flex flex-wrap gap-2">{items.map(item=><span key={item} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-300">{item}</span>)}</div></motion.div>{index<5&&<div className="mx-auto h-5 w-px bg-lime-300/40"/>}</React.Fragment>)}
          </div>
          <div className="mt-6 rounded-[2rem] border border-lime-300/20 bg-lime-300/[.05] p-6"><h3 className="text-xl font-semibold">Commercial application</h3><div className="mt-5 grid gap-4 md:grid-cols-4"><div><p className="font-semibold text-lime-300">Agency relationships</p><p className="mt-2 text-sm text-zinc-400">Translate media plans into scalable activation.</p></div><div><p className="font-semibold text-lime-300">Programmatic deals</p><p className="mt-2 text-sm text-zinc-400">PMP, PG, Preferred Deals and SPO strategies.</p></div><div><p className="font-semibold text-lime-300">Supply strategy</p><p className="mt-2 text-sm text-zinc-400">Connect inventory quality, access and commercial value.</p></div><div><p className="font-semibold text-lime-300">Client solutions</p><p className="mt-2 text-sm text-zinc-400">Align technology and formats with business objectives.</p></div></div></div>
        </section>

        <section id="fit" className="scroll-mt-20 border-t border-white/10 py-24">
          <p className="text-sm font-semibold uppercase tracking-[.2em] text-lime-100">Why hire me</p><h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-[-.04em]">The commercial skills AdTech teams need to grow.</h2><div className="mt-10 grid gap-4 md:grid-cols-2">{hireReasons.map((r,i)=>{const Icon=r.icon;return <motion.div whileHover={{y:-4}} key={r.title} className="rounded-3xl border border-white/10 bg-white/[.03] p-6"><Icon className="text-lime-300"/><h3 className="mt-8 text-xl font-semibold">{r.title}</h3><p className="mt-3 text-sm leading-6 text-zinc-500">{r.proof}</p></motion.div>})}</div>
        </section>


        <section className="mb-10 rounded-[2.25rem] bg-lime-300 p-8 text-black sm:p-12"><p className="text-xs font-semibold uppercase tracking-[.18em]">Ready for the next leadership challenge</p><div className="mt-4 flex flex-col justify-between gap-8 sm:flex-row sm:items-end"><h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-.04em] sm:text-5xl">Driving revenue growth, strategic partnerships and client success across AdTech.</h2><div className="flex flex-wrap gap-3"><a href="/Resume%20-%20Pratik%20Mishra.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white">Download Resume <ArrowUpRight size={16}/></a><a href="mailto:pratikmishra16@gmail.com" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-black/20 px-5 py-3 text-sm font-semibold text-black">Start a conversation <ArrowUpRight size={16}/></a></div></div></section>
      </main>

      <footer className="relative mx-auto flex max-w-7xl flex-col gap-2 border-t border-white/10 px-5 py-8 text-xs text-zinc-600 sm:flex-row sm:justify-between"><span>© 2026 Pratik Mishra</span><span>Revenue Growth · Platforms · Partnerships · Client Success</span></footer>
      <Analytics />
    </div>
  );
}