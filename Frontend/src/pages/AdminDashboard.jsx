import React from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { BarChart3, TrendingUp, Users, Factory, ArrowUpRight } from 'lucide-react';

const AnalyticsCard = ({ label, value, trend, icon: Icon }) => (
    <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
            <Icon className="w-20 h-20 text-coffee-dark" />
        </div>
        <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-sky-blue-light rounded-2xl flex items-center justify-center">
                <Icon className="w-6 h-6 text-coffee-dark" />
            </div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{label}</p>
        </div>
        <div className="flex items-end justify-between">
            <h3 className="text-3xl font-bold font-heading text-coffee-dark">{value}</h3>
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
                    <h1 className="text-3xl font-bold text-coffee-dark font-heading mb-2">Global Operations</h1>
                    <p className="text-gray-500">Real-time performance metrics across all manufacturing units.</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-6 py-2.5 bg-coffee-dark text-white font-bold rounded-xl text-sm flex items-center gap-2 shadow-lg hover:bg-black transition-all">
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
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-coffee-dark font-heading mb-6 flex items-center gap-2">
                        <Factory className="w-5 h-5 text-sky-blue-dark" /> Unit 1 vs Unit 2 Throughput
                    </h3>
                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm font-bold text-gray-600">Unit 1 (Garmenting)</span>
                                <span className="text-sm font-bold text-coffee">82% Capacity</span>
                            </div>
                            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-coffee w-[82%] rounded-full" />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm font-bold text-gray-600">Unit 2 (Printing & Finishing)</span>
                                <span className="text-sm font-bold text-sky-blue-dark">95% Capacity</span>
                            </div>
                            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-sky-blue-dark w-[95%] rounded-full" />
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 pt-8 border-t border-gray-50 text-center">
                        <p className="text-gray-400 text-xs">Awaiting Q3 Projections for Unit Expansion Phase III.</p>
                    </div>
                </div>

                {/* Client Distribution */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-coffee-dark font-heading mb-6">Client Distribution</h3>
                    <div className="flex items-center gap-8 h-40">
                        <div className="w-32 h-32 rounded-full border-[12px] border-coffee flex items-center justify-center">
                            <span className="text-lg font-bold text-coffee-dark">B2B</span>
                        </div>
                        <div className="space-y-4 flex-grow">
                            {[
                                { label: 'Educational', pct: '45%', color: 'bg-coffee' },
                                { label: 'Corporate', pct: '30%', color: 'bg-sky-blue-dark' },
                                { label: 'Healthcare', pct: '15%', color: 'bg-coffee-light' },
                                { label: 'Govt & Police', pct: '10%', color: 'bg-gray-400' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-3 h-3 rounded-full ${item.color}`} />
                                        <span className="text-xs font-medium text-gray-500">{item.label}</span>
                                    </div>
                                    <span className="text-xs font-bold text-coffee-dark">{item.pct}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};
