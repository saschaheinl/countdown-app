"use client";
import { useEffect, useState } from "react";

function calculate(target){
  const now=Date.now();
  const diff=Math.max(target.getTime()-now,0);
  const s=Math.floor(diff/1000);
  return {
    diff,
    days:Math.floor(s/86400),
    hours:Math.floor((s%86400)/3600),
    minutes:Math.floor((s%3600)/60),
    seconds:s%60
  };
}

export default function CountdownTimer({targetIsoString,label, men, women}){
  const target=new Date(targetIsoString);
  const [t,setT]=useState(()=>calculate(target));
  useEffect(()=>{
    const id=setInterval(()=>setT(calculate(target)),1000);
    return ()=>clearInterval(id);
  },[targetIsoString]);

  if(t.diff<=0) return <div>Time's up 🎉</div>;

  const Block=({l,v})=>(
    <div className="flex flex-col items-center px-4 py-3 rounded-2xl bg-slate-900/70 border border-slate-700/60 shadow-lg min-w-[90px]">
      <div className="text-4xl font-bold font-mono">{v}</div>
      <div className="mt-2 text-xs uppercase tracking-widest text-slate-400">{l}</div>
    </div>
  );

  return (
    <div className="flex flex-col items-center gap-8 text-center">
      {label && <h1 className="text-4xl font-semibold">{label}</h1>}
        {men && <h2 className="text-2xl font-semibold">Men: {men}</h2>}
        {women && <h2 className="text-2xl font-semibold">Women: {women}</h2>}
      <div className="flex gap-4">
        <Block l="Days" v={t.days}/>
        <Block l="Hours" v={String(t.hours).padStart(2,'0')}/>
        <Block l="Minutes" v={String(t.minutes).padStart(2,'0')}/>
        <Block l="Seconds" v={String(t.seconds).padStart(2,'0')}/>
      </div>
    </div>
  );
}
