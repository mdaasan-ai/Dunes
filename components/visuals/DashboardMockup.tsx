import React from 'react';
import { LayoutDashboard, Users, CreditCard, Settings, Search, Bell, Activity } from 'lucide-react';

export const DashboardMockup: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-100 rounded-lg overflow-hidden shadow-2xl border border-slate-300 flex flex-col font-sans text-xs md:text-sm">
      {/* Browser Bar */}
      <div className="h-8 bg-slate-200 border-b border-slate-300 flex items-center px-4 gap-2">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>
        <div className="ml-4 bg-white rounded px-2 py-0.5 text-[10px] text-slate-500 flex-1 max-w-[200px] text-center">
          admin.dunesclub.com
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-16 md:w-48 bg-[#002060] flex flex-col text-blue-100">
          <div className="h-14 flex items-center justify-center md:justify-start md:px-6 font-bold text-white tracking-widest border-b border-blue-900">
             <span className="hidden md:inline">DUNES ADMIN</span>
             <span className="md:hidden">DC</span>
          </div>
          <div className="p-2 md:p-4 space-y-1">
             <div className="flex items-center gap-3 bg-blue-800 text-white p-2 rounded-lg cursor-pointer">
                <LayoutDashboard size={16} />
                <span className="hidden md:inline">Dashboard</span>
             </div>
             <div className="flex items-center gap-3 hover:bg-blue-900 p-2 rounded-lg cursor-pointer transition-colors">
                <Users size={16} />
                <span className="hidden md:inline">Members</span>
             </div>
             <div className="flex items-center gap-3 hover:bg-blue-900 p-2 rounded-lg cursor-pointer transition-colors">
                <CreditCard size={16} />
                <span className="hidden md:inline">Finance</span>
             </div>
             <div className="flex items-center gap-3 hover:bg-blue-900 p-2 rounded-lg cursor-pointer transition-colors">
                <Activity size={16} />
                <span className="hidden md:inline">Access Logs</span>
             </div>
             <div className="flex items-center gap-3 hover:bg-blue-900 p-2 rounded-lg cursor-pointer transition-colors mt-auto">
                <Settings size={16} />
                <span className="hidden md:inline">Settings</span>
             </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
           {/* Header */}
           <div className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6">
              <div className="text-slate-800 font-bold text-lg">Dashboard Overview</div>
              <div className="flex items-center gap-4 text-slate-400">
                 <Search size={18} />
                 <Bell size={18} />
                 <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="admin" />
                 </div>
              </div>
           </div>

           {/* Content Body */}
           <div className="p-6 overflow-y-auto">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                 {[
                   { label: 'Total Members', val: '1,245', color: 'text-blue-600', trend: '+12%' },
                   { label: 'Active Today', val: '342', color: 'text-green-600', trend: '+5%' },
                   { label: 'Revenue (JD)', val: '12,450', color: 'text-yellow-600', trend: '+8%' },
                   { label: 'Pending Apps', val: '18', color: 'text-red-600', trend: '-2' },
                 ].map((stat, i) => (
                   <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                      <p className="text-slate-500 text-xs mb-1">{stat.label}</p>
                      <div className="flex items-end justify-between">
                        <h4 className="text-xl font-bold text-slate-800">{stat.val}</h4>
                        <span className={`text-xs font-bold ${stat.color}`}>{stat.trend}</span>
                      </div>
                   </div>
                 ))}
              </div>

              {/* Charts Area */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                 <div className="md:col-span-2 bg-white p-4 rounded-xl border border-slate-100 shadow-sm h-64 flex flex-col">
                    <h5 className="font-bold text-slate-700 mb-4">Membership Growth</h5>
                    {/* Fake Chart */}
                    <div className="flex-1 flex items-end justify-between gap-2 px-2">
                       {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
                          <div key={i} className="w-full bg-blue-100 rounded-t hover:bg-[#002060] transition-colors relative group" style={{ height: `${h}%` }}>
                             <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded pointer-events-none">
                                {h * 10}
                             </div>
                          </div>
                       ))}
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400 mt-2 px-1">
                       <span>Jan</span><span>Dec</span>
                    </div>
                 </div>
                 <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm h-64 flex flex-col">
                    <h5 className="font-bold text-slate-700 mb-4">Demographics</h5>
                    <div className="flex-1 flex items-center justify-center relative">
                       <div className="w-32 h-32 rounded-full border-[16px] border-[#002060] border-r-yellow-400 border-b-blue-400"></div>
                       <div className="absolute inset-0 flex items-center justify-center flex-col">
                          <span className="text-2xl font-bold text-slate-800">85%</span>
                          <span className="text-[10px] text-slate-500">Active</span>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Table Area */}
               <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center">
                     <h5 className="font-bold text-slate-700">Recent Access Logs</h5>
                     <button className="text-blue-600 text-xs font-bold">View All</button>
                  </div>
                  <table className="w-full text-left">
                     <thead className="bg-slate-50 text-slate-500">
                        <tr>
                           <th className="px-4 py-2 font-medium">Time</th>
                           <th className="px-4 py-2 font-medium">Member</th>
                           <th className="px-4 py-2 font-medium">Entry Point</th>
                           <th className="px-4 py-2 font-medium">Status</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100">
                        {[
                           { time: '10:42 AM', name: 'Sarah M.', loc: 'Main Gate', status: 'Granted', color: 'bg-green-100 text-green-700' },
                           { time: '10:38 AM', name: 'Omar K.', loc: 'Pool Area', status: 'Granted', color: 'bg-green-100 text-green-700' },
                           { time: '10:15 AM', name: 'Guest: John', loc: 'Main Gate', status: 'Denied', color: 'bg-red-100 text-red-700' },
                        ].map((row, i) => (
                           <tr key={i}>
                              <td className="px-4 py-2 text-slate-600">{row.time}</td>
                              <td className="px-4 py-2 font-medium text-slate-800">{row.name}</td>
                              <td className="px-4 py-2 text-slate-600">{row.loc}</td>
                              <td className="px-4 py-2"><span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${row.color}`}>{row.status}</span></td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
           </div>
        </div>
      </div>
    </div>
  );
};
