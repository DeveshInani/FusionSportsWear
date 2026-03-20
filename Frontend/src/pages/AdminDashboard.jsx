import React from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { BarChart3, TrendingUp, Users, Factory, ArrowUpRight } from 'lucide-react';

const AnalyticsCard = ({ label, value, trend, icon: Icon }) => (
    <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
            <Icon className="w-20 h-20 text-primary-blue" />
        </div>
        <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
                <Icon className="w-6 h-6 text-primary-blue" />
            </div>
            <p className="text-sm font-black text-slate-400 uppercase tracking-widest">{label}</p>
        </div>
        <div className="flex items-end justify-between">
            <h3 className="text-3xl font-black font-heading text-primary-blue tracking-tighter">{value}</h3>
            <div className="flex items-center gap-1 text-green-500 font-bold text-xs bg-green-50 px-2 py-1 rounded-lg">
                <TrendingUp className="w-3 h-3" /> {trend}
            </div>
        </div>
    </div>
);

export const AdminDashboard = () => {
    return (
        <DashboardLayout title="Admin Control Center">
            <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-primary-blue font-heading mb-3 tracking-tighter">Global Operations</h1>
                    <p className="text-slate-500 font-medium">Real-time performance metrics across all manufacturing units.</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-8 py-4 bg-primary-blue text-white font-black uppercase text-xs tracking-widest rounded-xl flex items-center gap-3 shadow-xl shadow-primary-blue/20 hover:bg-accent-red transition-all">
                        Export Report <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <AnalyticsCard label="Total Revenue" value="₹4.2 Cr" trend="+12.5%" icon={BarChart3} />
                <AnalyticsCard label="Active Clients" value="542" trend="+4.2%" icon={Users} />
                <AnalyticsCard label="Units in Prod." value="1.2M" trend="+8.1%" icon={Factory} />
                <AnalyticsCard label="Efficiency" value="94.2%" trend="+2.0%" icon={TrendingUp} />
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Production Heatmap Mock */}
                <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
                    <h3 className="font-black text-primary-blue font-heading mb-8 flex items-center gap-3 text-lg uppercase tracking-tight">
                        <Factory className="w-6 h-6 text-accent-red" /> Throughput Efficiency
                    </h3>
                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between mb-3">
                                <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Unit 1 (Garmenting)</span>
                                <span className="text-xs font-black text-accent-red uppercase tracking-widest">82% Capacity</span>
                            </div>
                            <div className="h-4 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                                <div className="h-full bg-accent-red w-[82%] rounded-full shadow-lg shadow-accent-red/20" />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-3">
                                <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Unit 2 (Finishing)</span>
                                <span className="text-xs font-black text-primary-blue uppercase tracking-widest">95% Capacity</span>
                            </div>
                            <div className="h-4 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                                <div className="h-full bg-primary-blue w-[95%] rounded-full shadow-lg shadow-primary-blue/20" />
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 pt-8 border-t border-gray-50 text-center">
                        <p className="text-gray-400 text-xs">Awaiting Q3 Projections for Unit Expansion Phase III.</p>
                    </div>
                </div>

                {/* Client Distribution */}
                <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
                    <h3 className="font-black text-primary-blue font-heading mb-8 text-lg uppercase tracking-tight">Client Distribution</h3>
                    <div className="flex items-center gap-10 h-48">
                        <div className="w-36 h-36 rounded-full border-[15px] border-primary-blue flex items-center justify-center shadow-xl">
                            <span className="text-xl font-black text-primary-blue">B2B</span>
                        </div>
                        <div className="space-y-4 flex-grow">
                            {[
                                { label: 'Educational', pct: '45%', color: 'bg-primary-blue' },
                                { label: 'Corporate', pct: '30%', color: 'bg-accent-red' },
                                { label: 'Healthcare', pct: '15%', color: 'bg-blue-600' },
                                { label: 'Govt & Police', pct: '10%', color: 'bg-slate-400' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-4 h-4 rounded-lg ${item.color} shadow-sm`} />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{item.label}</span>
                                    </div>
                                    <span className="text-xs font-black text-primary-blue">{item.pct}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};
