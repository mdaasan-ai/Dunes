import React from 'react';
import { QrCode, Bell, Menu, Calendar, User, Home, ChevronRight, Plus, CreditCard, LayoutGrid } from 'lucide-react';

export const PhoneMockup: React.FC<{ variant: 'home' | 'events', theme?: 'light' | 'dark' }> = ({ variant, theme = 'light' }) => {
  const isDark = theme === 'dark';
  const bgColor = isDark ? 'bg-[#001540]' : 'bg-slate-50';
  const textColor = isDark ? 'text-white' : 'text-[#002060]';
  const cardBg = isDark ? 'bg-[#002060]' : 'bg-white';
  const cardBorder = isDark ? 'border-blue-900' : 'border-slate-100';
  const subText = isDark ? 'text-blue-200' : 'text-slate-500';

  return (
    <div className={`relative mx-auto border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-2xl flex flex-col overflow-hidden ring-1 ring-white/10`}>
      {/* Notch */}
      <div className="h-[32px] w-full bg-gray-800 absolute top-0 left-0 z-20 flex justify-center">
        <div className="h-[18px] w-[120px] bg-black rounded-b-xl"></div>
      </div>
      
      {/* Screen Content */}
      <div className={`flex-1 ${bgColor} overflow-y-auto w-full pt-8 pb-4 relative no-scrollbar transition-colors duration-300`}>
        
        {/* Status Bar simulation */}
        <div className="px-5 flex justify-between items-center mb-2">
           {isDark ? (
             <span className="text-white/0 text-xs">.</span> 
           ) : (
             <Menu size={20} className="text-slate-600" />
           )}
           <div className={`flex gap-3 ${isDark ? 'absolute top-4 right-5' : ''}`}>
             <Bell size={20} className={isDark ? "text-white" : "text-slate-600"} />
             <div className="w-5 h-5 bg-yellow-500 rounded-full overflow-hidden border border-white">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
             </div>
           </div>
        </div>

        {variant === 'home' ? (
          <div className="px-5 space-y-6">
            
            {/* Dark Mode Logo Header (Fixed: 2 Separate Strokes + DUNES CLUB / AMMAN) */}
            {isDark && (
              <div className="flex flex-col items-center mt-6 mb-8 animate-fade-in">
                <h3 className="text-white font-serif tracking-widest text-2xl font-semibold">DUNES CLUB</h3>
                <p className="text-white text-[10px] tracking-[0.4em] font-light uppercase mt-1">AMMAN</p>
                {/* Two Separate Strokes SVG */}
                <svg width="100" height="20" viewBox="0 0 100 20" className="mt-2 opacity-90">
                  {/* Left Stroke */}
                  <path d="M5,15 Q25,5 45,15" fill="none" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round" />
                  {/* Right Stroke (Higher/Offset) */}
                  <path d="M40,10 Q65,0 95,10" fill="none" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
            )}

            {/* Welcome */}
            <div className="text-center mt-2">
               <h3 className={`text-2xl font-light ${isDark ? 'text-white' : 'text-[#002060]'}`}>Welcome, John</h3>
            </div>

            {isDark ? (
              // Dark Mode Grid Layout
              <div className="grid grid-cols-2 gap-4 mt-8">
                  {[
                    { icon: Calendar, label: "Bookings" },
                    { icon: CreditCard, label: "Membership" },
                    { icon: LayoutGrid, label: "Events" },
                    { icon: User, label: "Payments" }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-[#002060] aspect-square rounded-2xl flex flex-col items-center justify-center gap-3 border border-blue-900/50 shadow-lg hover:bg-[#002870] transition-colors cursor-pointer group">
                        <div className="p-3 rounded-lg border border-white/10 bg-white/5 group-hover:bg-white/10 transition-colors">
                          <item.icon size={28} className="text-white" />
                        </div>
                        <span className="text-white text-sm font-light tracking-wide">{item.label}</span>
                    </div>
                  ))}
              </div>
            ) : (
              <>
                {/* Standard Member Card */}
                <div className="bg-[#002060] rounded-2xl p-5 text-white shadow-lg relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400 rounded-full blur-2xl opacity-20 -mr-10 -mt-10"></div>
                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <div>
                      <p className="text-yellow-400 text-xs font-bold tracking-widest uppercase">Member ID</p>
                      <p className="font-mono text-lg">8829-1029</p>
                    </div>
                    <div className="bg-white/10 p-1 rounded">
                      <span className="text-xs font-bold px-1">VIP</span>
                    </div>
                  </div>
                  <div className="bg-white p-2 rounded-xl w-full flex items-center justify-center py-4 mb-2">
                     <QrCode size={64} className="text-slate-900" />
                  </div>
                  <p className="text-center text-[10px] text-blue-200">Scan at Entry Gate</p>
                </div>

                {/* Quick Actions */}
                <div>
                  <h4 className="font-bold text-slate-800 mb-3 text-sm">Quick Actions</h4>
                  <div className="grid grid-cols-2 gap-3">
                     <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-2 py-4">
                        <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-[#002060]">
                          <Plus size={20} />
                        </div>
                        <span className="text-xs font-bold text-slate-600">Book Court</span>
                     </div>
                     <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-2 py-4">
                        <div className="w-10 h-10 bg-yellow-50 rounded-full flex items-center justify-center text-yellow-600">
                          <User size={20} />
                        </div>
                        <span className="text-xs font-bold text-slate-600">Guest Pass</span>
                     </div>
                  </div>
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="px-5 space-y-4">
             {/* Events Header */}
            <div>
              <h3 className={`text-2xl font-bold ${textColor}`}>Upcoming</h3>
              <p className={`${subText} text-xs`}>Don't miss out on club events</p>
            </div>

            {/* Event Card 1 */}
            <div className={`${cardBg} rounded-xl overflow-hidden shadow-sm border ${cardBorder}`}>
              <div className="h-24 bg-blue-100 w-full relative">
                 <div className="absolute inset-0 flex items-center justify-center text-blue-300">
                    <Calendar size={40} />
                 </div>
              </div>
              <div className="p-3">
                <div className="flex justify-between items-start">
                   <div>
                     <h5 className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-800'}`}>Summer Pool Party</h5>
                     <p className={`text-xs ${subText}`}>Fri, Aug 12 • 06:00 PM</p>
                   </div>
                   <button className="bg-[#002060] text-white text-[10px] px-2 py-1 rounded-full border border-white/20">Book</button>
                </div>
              </div>
            </div>

             {/* Event Card 2 */}
            <div className={`${cardBg} rounded-xl overflow-hidden shadow-sm border ${cardBorder}`}>
              <div className="h-24 bg-yellow-100 w-full relative">
                 <div className="absolute inset-0 flex items-center justify-center text-yellow-300">
                    <User size={40} />
                 </div>
              </div>
              <div className="p-3">
                <div className="flex justify-between items-start">
                   <div>
                     <h5 className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-800'}`}>Tennis Tournament</h5>
                     <p className={`text-xs ${subText}`}>Sat, Aug 20 • 09:00 AM</p>
                   </div>
                   <button className="bg-[#002060] text-white text-[10px] px-2 py-1 rounded-full border border-white/20">Book</button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Bottom Nav */}
      <div className={`h-[60px] ${isDark ? 'bg-[#001540] border-blue-900' : 'bg-white border-slate-100'} border-t flex justify-around items-center px-2 z-20`}>
        <div className={`p-2 rounded-xl ${variant === 'home' ? (isDark ? 'text-white bg-white/10' : 'text-[#002060] bg-blue-50') : 'text-slate-400'}`}>
           <Home size={20} />
        </div>
        <div className={`p-2 rounded-xl ${variant === 'events' ? (isDark ? 'text-white bg-white/10' : 'text-[#002060] bg-blue-50') : 'text-slate-400'}`}>
           <Calendar size={20} />
        </div>
        <div className="p-2 rounded-xl text-slate-400">
           <User size={20} />
        </div>
      </div>
    </div>
  );
};