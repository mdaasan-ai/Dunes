import React from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Clock,
  DollarSign,
  Globe,
  Mail,
  Phone
} from 'lucide-react';
import { SlideData, InvestmentItem, TimelinePhase } from '../../types';
import { PhoneMockup } from '../visuals/PhoneMockup';
import { DashboardMockup } from '../visuals/DashboardMockup';

// --- LANDING SLIDE ---
export const LandingSlide: React.FC<{ data: SlideData }> = ({ data }) => {
  return (
    <div className="w-full h-full bg-[#001030] flex flex-row items-center justify-between overflow-hidden relative">
      {/* Background Gradient */}
      <div className="absolute top-[-20%] right-[-10%] w-[1000px] h-[1000px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* Left Column: Text Content (40% Width) */}
      <div className="w-[40%] h-full flex flex-col justify-center pl-16 z-20 relative">
          <div className="space-y-2 mb-10">
              <h1 className="text-white text-5xl lg:text-6xl font-serif tracking-wider font-bold leading-none">DUNES CLUB</h1>
              <h2 className="text-white text-xl lg:text-2xl font-sans tracking-[0.5em] font-light uppercase pl-1 text-blue-200">AMMAN</h2>
              
              {/* Logo: Two Separate Golden Strokes */}
              <div className="pt-6">
                <svg width="220" height="30" viewBox="0 0 220 30" className="opacity-90">
                    <path d="M5,20 Q60,5 100,20" fill="none" stroke="#D4AF37" strokeWidth="5" strokeLinecap="round" />
                    <path d="M90,12 Q140,0 210,15" fill="none" stroke="#D4AF37" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </div>
          </div>
          
          <div className="space-y-6">
             <div className="w-24 h-1.5 bg-blue-500 rounded-full"></div>
             <h3 className="text-white text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight">
               COMPREHENSIVE<br/>
               CLUB MANAGEMENT<br/>
               SYSTEM
             </h3>
             <p className="text-slate-400 text-lg lg:text-xl font-light tracking-wide max-w-md">
               Digital Transformation Proposal
             </p>
          </div>
          
          <div className="mt-12">
             <span className="text-sm uppercase tracking-widest text-[#D4AF37] font-bold border border-[#D4AF37]/30 px-6 py-3 rounded-full bg-[#D4AF37]/10">
               Prepared by Confstep
             </span>
          </div>
      </div>

      {/* Right Column: Visual Composition (60% Width) */}
      <div className="w-[60%] h-full relative flex items-center justify-center">
           {/* 
              Composition Wrapper: 
              Wider container to allow phone to sit further left.
           */}
           <div className="relative w-[1100px] h-[650px] transform scale-[0.6] md:scale-[0.75] lg:scale-[0.85] xl:scale-[0.9] origin-center -translate-x-12">
               
               {/* 1. Dashboard (Laptop) - Placed to the Right */}
               <div className="absolute top-0 right-0 w-[800px] h-[520px] z-10 shadow-2xl rounded-xl border-4 border-slate-700/50 bg-slate-800">
                   <DashboardMockup />
               </div>

               {/* 2. Phone - Moved significantly to the LEFT to fill space */}
               <div className="absolute bottom-[-20px] left-[-60px] w-[320px] z-30 drop-shadow-2xl filter hover:-translate-y-2 transition-transform duration-500">
                   <PhoneMockup variant="home" theme="dark" />
               </div>

               {/* Decorative Element linking them */}
               <div className="absolute bottom-[20px] left-[50px] w-[400px] h-[300px] bg-blue-600/10 rounded-full blur-3xl -z-10"></div>
           </div>
      </div>
    </div>
  );
};

// --- TITLE SLIDE ---
export const TitleSlide: React.FC<{ data: SlideData }> = ({ data }) => {
  const { content } = data;
  return (
    <div className="flex flex-col items-center justify-center h-full w-full relative z-10 bg-[#002060] text-white overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-500 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-800 rounded-full blur-[100px]" />
      </div>

      <div className="z-20 text-center flex flex-col items-center animate-fade-in-up">
        {/* BIGGER LOGO AREA */}
        <div className="mb-14 relative flex flex-col items-center">
             <h1 className="text-6xl md:text-8xl font-sans tracking-[0.2em] font-bold text-white mb-4">
               DUNES CLUB
             </h1>
             <p className="text-2xl md:text-3xl font-sans tracking-[0.4em] text-white/90 uppercase text-center mb-8">
               AMMAN
             </p>
             <svg width="400" height="50" viewBox="0 0 300 40">
                <path d="M10,25 Q80,5 140,25" fill="none" stroke="#FFC107" strokeWidth="6" strokeLinecap="round" />
                <path d="M130,15 Q200,0 290,15" fill="none" stroke="#FFC107" strokeWidth="6" strokeLinecap="round" />
             </svg>
        </div>

        <div className="space-y-6 max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            {data.title}
          </h2>
          <div className="w-32 h-1.5 bg-[#FFC107] mx-auto rounded-full my-8"></div>
          <p className="text-2xl text-blue-100 tracking-wide font-light">
            {data.subtitle}
          </p>
        </div>

        <div className="mt-20 text-center">
          <p className="text-sm uppercase tracking-widest text-[#FFC107] font-bold mb-4">Presented By</p>
          <div className="bg-white/10 backdrop-blur-md px-10 py-4 rounded-full border border-white/20">
             <span className="text-2xl font-bold tracking-wide">{content.preparedBy}</span>
          </div>
          <p className="text-blue-200 mt-6 text-base">{content.date}</p>
        </div>
      </div>
    </div>
  );
};

// --- TWO COLUMN SLIDE ---
export const TwoColumnSlide: React.FC<{ data: SlideData }> = ({ data }) => {
  const { content } = data;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 h-full items-center px-4">
      <div className="space-y-8">
        {content.left.map((text: string, idx: number) => (
          <div key={idx} className="flex gap-6 group">
            <div className="min-w-8 mt-1 text-[#FFC107] transition-transform group-hover:scale-110">
              <CheckCircle2 size={32} />
            </div>
            {/* Increased font size */}
            <p className="text-xl lg:text-2xl text-slate-700 leading-relaxed font-light">{text}</p>
          </div>
        ))}
      </div>
      
      <div className="bg-slate-50 p-10 rounded-3xl border-l-8 border-[#002060] shadow-md h-full flex flex-col justify-center">
        {content.right.type === 'list' ? (
           <>
            <h3 className="text-3xl font-bold text-[#002060] mb-8">{content.right.title}</h3>
            <ul className="space-y-6">
              {content.right.items.map((item: string, i: number) => (
                <li key={i} className="flex items-center gap-4 text-slate-700 text-xl">
                   <div className="w-3 h-3 bg-[#FFC107] rounded-full"></div>
                   {item}
                </li>
              ))}
            </ul>
           </>
        ) : (
          <div className="text-center">
            <p className="text-slate-500 font-medium mb-4 uppercase tracking-wide text-lg">{content.right.highlightLabel}</p>
            <div className="text-8xl font-black text-[#002060] mb-8 tracking-tight">
              {content.right.highlight}
            </div>
            <p className="text-slate-600 text-xl leading-relaxed border-t border-slate-200 pt-8">
              {content.right.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// --- BULLET LIST SLIDE ---
export const BulletListSlide: React.FC<{ data: SlideData }> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full content-center">
      {data.content.map((section: any, idx: number) => (
        <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all">
          <h3 className="text-2xl font-bold text-[#002060] mb-6 pb-4 border-b border-slate-100 flex items-center gap-3">
            <span className="w-2 h-10 bg-[#FFC107] rounded-full"></span>
            {section.heading}
          </h3>
          <ul className="space-y-4">
            {section.points.map((point: string, pIdx: number) => (
              <li key={pIdx} className="flex items-start gap-4 text-slate-600 text-lg">
                <span className="mt-2.5 w-2 h-2 bg-blue-300 rounded-full shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

// --- GRID CARDS SLIDE ---
export const GridCardsSlide: React.FC<{ data: SlideData }> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full content-center">
      {data.content.map((card: any, idx: number) => (
        <div key={idx} className="bg-slate-50 p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:bg-white transition-all duration-300 group">
          <h3 className="text-2xl font-bold text-[#002060] mb-6 group-hover:text-blue-700 transition-colors border-b-2 border-transparent group-hover:border-[#FFC107] inline-block pb-1">
            {card.title}
          </h3>
          <ul className="space-y-4">
            {card.items.map((item: string, i: number) => (
              <li key={i} className="text-lg text-slate-600 flex items-center gap-3">
                <ArrowRight size={18} className="text-[#FFC107] opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="group-hover:translate-x-2 transition-transform">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

// --- TIMELINE SLIDE ---
export const TimelineSlide: React.FC<{ data: SlideData }> = ({ data }) => {
  const phases = data.content as TimelinePhase[];
  return (
    <div className="flex flex-col h-full overflow-y-auto pr-4 pl-2">
      <div className="space-y-8 pl-8 border-l-[4px] border-[#002060]/20 ml-6 py-6">
        {phases.map((phase, idx) => (
          <div key={idx} className="relative pl-10 group">
            {/* Timeline Dot */}
            <div className="absolute -left-[45px] top-2 w-8 h-8 bg-white border-[6px] border-[#002060] rounded-full group-hover:border-[#FFC107] transition-colors duration-300"></div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 group-hover:shadow-md transition-shadow">
              <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
                <h3 className="font-bold text-slate-800 text-xl lg:text-2xl">
                  <span className="text-[#002060] mr-3 uppercase tracking-wider text-base">{phase.phase}:</span>
                  {phase.title}
                </h3>
                <span className="px-4 py-1.5 bg-yellow-50 text-yellow-700 text-sm font-bold rounded-full flex items-center gap-2 border border-yellow-100">
                  <Clock size={16} />
                  {phase.duration}
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                {phase.deliverables.map((del, dIdx) => (
                  <span key={dIdx} className="text-sm lg:text-base text-slate-600 bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200">
                    {del}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- TABLE SLIDE ---
export const TableSlide: React.FC<{ data: SlideData }> = ({ data }) => {
  const { items, terms } = data.content;
  
  return (
    <div className="flex flex-col h-full justify-center px-4">
      <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm mb-10 bg-white">
        <table className="w-full text-left text-base lg:text-lg">
          <thead className="bg-[#002060] text-white font-bold uppercase text-sm tracking-wider">
            <tr>
              <th className="px-8 py-6">Service Component</th>
              <th className="px-8 py-6 text-right">Investment (JD)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((row: InvestmentItem, idx: number) => (
              <tr key={idx} className="hover:bg-blue-50/50 transition-colors">
                <td className="px-8 py-5 text-slate-700 font-medium">{row.component}</td>
                <td className="px-8 py-5 text-right text-slate-800 tabular-nums font-semibold">
                  {row.cost.toLocaleString()}
                </td>
              </tr>
            ))}
            <tr className="bg-yellow-50 font-bold text-[#002060] text-xl">
              <td className="px-8 py-6">TOTAL PROJECT INVESTMENT</td>
              <td className="px-8 py-6 text-right">
                {items.reduce((acc: number, item: InvestmentItem) => acc + item.cost, 0).toLocaleString()} JD
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-[#002060] text-white p-8 rounded-2xl shadow-lg">
        <h4 className="flex items-center gap-3 font-bold text-xl mb-6 text-[#FFC107]">
          <DollarSign size={24} />
          Payment Structure
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {terms.map((term: string, idx: number) => (
            <div key={idx} className="bg-white/10 p-4 rounded-xl text-base border border-white/10 backdrop-blur-sm">
              {term}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- APP SHOWCASE SLIDE ---
export const AppShowcaseSlide: React.FC<{ data: SlideData }> = ({ data }) => {
  return (
    <div className="flex flex-col md:flex-row h-full items-center justify-center gap-16">
      <div className="flex-1 space-y-10">
         <p className="text-2xl text-slate-700 leading-relaxed font-light">
           {data.content.description}
         </p>
         <ul className="space-y-6">
           {data.content.features.map((feature: string, idx: number) => (
             <li key={idx} className="flex items-center gap-4">
               <div className="bg-[#002060] p-2 rounded-full text-white">
                 <CheckCircle2 size={24} />
               </div>
               <span className="text-2xl font-bold text-[#002060]">{feature}</span>
             </li>
           ))}
         </ul>
      </div>
      <div className="flex-1 flex justify-center items-center scale-90 md:scale-100 lg:scale-110 gap-8">
         <div className="transform -rotate-6 hover:rotate-0 transition-transform duration-500 hover:z-10 origin-center">
            <PhoneMockup variant="home" />
         </div>
         <div className="hidden lg:block transform rotate-6 hover:rotate-0 transition-transform duration-500 mt-16 hover:z-10 origin-center">
            <PhoneMockup variant="events" />
         </div>
      </div>
    </div>
  );
};

// --- DASHBOARD SHOWCASE SLIDE ---
export const DashboardShowcaseSlide: React.FC<{ data: SlideData }> = ({ data }) => {
  return (
    <div className="flex flex-col h-full gap-8">
      <div className="flex justify-between items-end shrink-0">
        <p className="text-xl text-slate-700 max-w-3xl leading-relaxed">
           {data.content.description}
        </p>
        <div className="flex gap-3">
           {data.content.features.map((f: string, i: number) => (
             <span key={i} className="text-sm font-bold text-[#002060] bg-blue-50 px-4 py-2 rounded-full border border-blue-100">
               {f}
             </span>
           ))}
        </div>
      </div>
      
      <div className="flex-1 w-full bg-slate-200 p-4 rounded-2xl shadow-inner overflow-hidden relative">
         <div className="w-full h-full transform transition-transform hover:scale-[1.005] duration-500">
            <DashboardMockup />
         </div>
      </div>
    </div>
  );
};

// --- CLOSING SLIDE ---
export const ClosingSlide: React.FC<{ data: SlideData }> = ({ data }) => {
  const { steps, contact } = data.content;
  return (
    <div className="flex flex-col h-full justify-between">
      {/* Steps Section */}
      <div className="mt-4">
        <div className="flex items-center gap-3 mb-8">
            <div className="h-8 w-1.5 bg-[#FFC107] rounded-full"></div>
            <h3 className="text-2xl font-bold text-[#002060]">Execution Roadmap</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
           {steps.map((step: string, idx: number) => (
             <div key={idx} className="group relative bg-white p-6 rounded-2xl border border-slate-100 hover:border-[#FFC107]/50 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden h-40 flex flex-col justify-end">
               
               {/* Watermark Number in Background */}
               <div className="absolute -top-6 -right-4 text-9xl font-black text-slate-50 group-hover:text-blue-50/80 transition-colors select-none">
                 {idx + 1}
               </div>

               {/* Foreground Number Badge */}
               <div className="absolute top-5 left-5 w-10 h-10 bg-blue-50 text-[#002060] rounded-full flex items-center justify-center font-bold text-lg group-hover:bg-[#FFC107] group-hover:text-white transition-colors shadow-sm">
                 {idx + 1}
               </div>

               <p className="text-slate-800 font-bold text-lg leading-tight relative z-10 group-hover:text-[#002060] transition-colors">
                 {step}
               </p>
             </div>
           ))}
        </div>
      </div>

      {/* Footer / Contact Section */}
      <div className="bg-[#002060] text-white rounded-3xl p-10 md:p-12 shadow-2xl relative overflow-hidden mt-8">
         {/* Decorative Circles */}
         <div className="absolute top-0 right-0 w-80 h-80 bg-[#FFC107] opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500 opacity-10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
         
         <div className="relative z-10 text-center space-y-8">
           <h2 className="text-4xl font-bold">Let's Build the Future of Dunes Club</h2>
           
           <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-4">
             <div className="flex items-center gap-3 bg-white/10 px-6 py-3 rounded-full text-base hover:bg-white/20 transition-all border border-white/5">
               <Mail size={20} className="text-[#FFC107]" />
               <a href={`mailto:${contact.email}`} className="hover:text-[#FFC107] transition-colors">{contact.email}</a>
             </div>
             <div className="flex items-center gap-3 bg-white/10 px-6 py-3 rounded-full text-base hover:bg-white/20 transition-all border border-white/5">
               <Phone size={20} className="text-[#FFC107]" />
               <span>{contact.phone}</span>
             </div>
             <div className="flex items-center gap-3 bg-white/10 px-6 py-3 rounded-full text-base hover:bg-white/20 transition-all border border-white/5">
               <Globe size={20} className="text-[#FFC107]" />
               <a href={`https://${contact.web}`} target="_blank" rel="noreferrer" className="hover:text-[#FFC107] transition-colors">{contact.web}</a>
             </div>
           </div>
         </div>
      </div>
    </div>
  );
};