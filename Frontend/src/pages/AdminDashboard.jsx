import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Search, Bell, User, TrendingUp, ShoppingBag, Truck, Package, BarChart3, Activity } from 'lucide-react';
import { cn } from '@/utils/cn';
import { motion } from 'framer-motion';
import api from '@/services/api';

const summaryCards = [
    { label: 'Total Sales', value: '$124,400', icon: TrendingUp, color: 'bg-white', iconColor: 'text-primary-blue', trend: '+12.5%' },
    { label: 'Customers', value: '2,840', icon: User, color: 'bg-white', iconColor: 'text-slate-900', trend: '+5.2%' },
    { label: 'Products', value: '1,240', icon: Package, color: 'bg-white', iconColor: 'text-primary-blue', trend: '+2.1%' },
    { label: 'Orders', value: '1,640', icon: ShoppingBag, color: 'bg-white', iconColor: 'text-slate-900', trend: '+8.4%' },
];

const orders = [
    { id: '#127381', customer: 'Alex Almond', date: '12 Nov 2025', item: 'Denim Jacket', price: '$120', total: '$240', status: 'Pending' },
    { id: '#127382', customer: 'Anitra Sen', date: '10 Nov 2025', item: 'Gown', price: '$220', total: '$220', status: 'Pending' },
    { id: '#127383', customer: 'John Doe', date: '12 Nov 2025', item: 'Floral Shirt', price: '$120', total: '$240', status: 'Completed' },
    { id: '#127384', customer: 'Alisha Madrin', date: '8 Nov 2025', item: 'Floral Dress', price: '$120', total: '$240', status: 'Pending' },
    { id: '#127385', customer: 'Alex Holland', date: '12 Nov 2025', item: 'Gown', price: '$120', total: '$240', status: 'Pending' },
];

export const AdminDashboard = () => {
    const [stats, setStats] = useState({ pending_enquiries: 0, pending_custom_orders: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/enquiries/stats/dashboard');
                setStats(response.data);
            } catch (error) {
                console.error('Failed to fetch dashboard stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);
    return (
        <DashboardLayout title="Dashboard">
            <div className="mb-10 px-8 py-10 bg-slate-950 rounded-[2.5rem] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary-blue/10 rounded-full blur-[120px] -mr-48 -mt-48 transition-transform group-hover:scale-110 duration-700" />
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div>
                        <h2 className="text-4xl font-black text-white tracking-tight mb-2">Welcome back, <span className="text-primary-blue underline decoration-2 underline-offset-8">Admin</span> 👋</h2>
                        <p className="text-slate-400 font-medium tracking-wide">
                            {loading ? 'Loading...' : `You have ${stats.pending_enquiries} new enquiries and ${stats.pending_custom_orders} pending custom orders today.`}
                        </p>
                    </div>
                    <div className="flex items-center gap-4 w-full lg:w-auto">
                        <div className="relative flex-1 lg:w-80">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search everything..."
                                className="w-full pl-12 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/50 transition-all placeholder:text-slate-500"
                            />
                        </div>
                        <button className="relative w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary-blue transition-all group/btn">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-4 right-4 w-2 h-2 bg-primary-blue rounded-full border-2 border-slate-950" />
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
                {summaryCards.map((card) => (
                    <div key={card.label} className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 group hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <div className="flex items-start justify-between mb-4">
                            <div className={cn("p-4 rounded-2xl transition-colors bg-slate-50 group-hover:bg-primary-blue group-hover:text-white", card.iconColor)}>
                                <card.icon className="w-6 h-6" />
                            </div>
                            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">{card.trend}</span>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{card.label}</p>
                            <h2 className="text-3xl font-black text-slate-900 tracking-tight">{card.value}</h2>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">
                <div className="xl:col-span-2 bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 mb-1">Sales Analytics</h3>
                            <p className="text-xs text-slate-400 font-medium">Growth performance from last month</p>
                        </div>
                        <div className="flex items-center gap-2">
                             <select className="px-4 py-2 border border-slate-100 rounded-xl text-xs font-bold bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary-blue/10">
                                <option>Weekly</option>
                                <option>Monthly</option>
                                <option>Yearly</option>
                            </select>
                        </div>
                    </div>
                    <div className="h-[300px] flex items-end gap-3 px-4">
                        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                                <div 
                                    className={cn(
                                        "w-full rounded-t-xl transition-all duration-500 relative",
                                        i % 2 === 0 ? "bg-slate-900 group-hover:bg-primary-blue" : "bg-slate-100 group-hover:bg-primary-blue/30"
                                    )} 
                                    style={{ height: `${h}%` }}
                                >
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                        {h}k
                                    </div>
                                </div>
                                <span className="text-[10px] font-bold text-slate-400">{['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i]}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-black text-slate-900">Delivery Mix</h3>
                        <span className="p-2 rounded-xl bg-slate-50 text-slate-400 hover:text-primary-blue transition-colors"><BarChart3 className="w-5 h-5" /></span>
                    </div>
                    <div className="flex justify-center mb-10 relative group">
                        {/* Custom SVG Donut for better look */}
                        <svg className="w-48 h-48 -rotate-90">
                            <circle cx="96" cy="96" r="80" fill="transparent" stroke="#f1f5f9" strokeWidth="20" />
                            <circle cx="96" cy="96" r="80" fill="transparent" stroke="#0ea5e9" strokeWidth="20" strokeDasharray="502" strokeDashoffset="150" strokeLinecap="round" className="transition-all duration-1000 group-hover:stroke-slate-900" />
                            <circle cx="96" cy="96" r="80" fill="transparent" stroke="#0f172a" strokeWidth="20" strokeDasharray="502" strokeDashoffset="400" strokeLinecap="round" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <p className="text-3xl font-black text-slate-900 tracking-tight">84%</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Efficiency</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        {[
                            { label: 'Standard Delivery', value: '65%', color: 'bg-primary-blue' },
                            { label: 'Express Shipping', value: '25%', color: 'bg-slate-900' },
                            { label: 'Local Pickup', value: '10%', color: 'bg-slate-200' },
                        ].map((item) => (
                            <div key={item.label} className="group cursor-default">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <div className={cn("w-2 h-2 rounded-full", item.color)} />
                                        <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900 transition-colors">{item.label}</span>
                                    </div>
                                    <span className="text-xs font-black text-slate-900">{item.value}</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden">
                                    <div className={cn("h-full transition-all duration-1000", item.color)} style={{ width: item.value }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 leading-none mb-1">Recent Transactions</h3>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Order Stream</p>
                        </div>
                        <button className="px-5 py-2.5 bg-slate-50 text-slate-900 text-xs font-bold rounded-xl hover:bg-primary-blue hover:text-white transition-all border border-slate-100">View All</button>
                    </div>
                    <div className="overflow-x-auto -mx-2">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-slate-50">
                                    <th className="px-5 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Order</th>
                                    <th className="px-5 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer</th>
                                    <th className="px-5 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount</th>
                                    <th className="px-5 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {orders.map((order) => (
                                    <tr key={order.id} className="group hover:bg-slate-50/50 transition-all cursor-pointer">
                                        <td className="px-5 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center group-hover:bg-primary-blue/10 group-hover:text-primary-blue transition-colors">
                                                    <Package className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-slate-900 uppercase tracking-tight">{order.item}</p>
                                                    <p className="text-[9px] font-bold text-slate-400">{order.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-6">
                                            <p className="text-xs font-bold text-slate-900 uppercase tracking-tight">{order.customer}</p>
                                            <p className="text-[9px] font-bold text-slate-400">{order.date}</p>
                                        </td>
                                        <td className="px-5 py-6">
                                            <p className="text-xs font-black text-slate-900">{order.total}</p>
                                        </td>
                                        <td className="px-5 py-6 text-right">
                                            <span className={cn(
                                                "px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest border",
                                                order.status === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                                            )}>
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 leading-none mb-1">Production Mix</h3>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Inventory Distribution</p>
                        </div>
                        <Activity className="w-5 h-5 text-primary-blue" />
                    </div>
                    <div className="space-y-8">
                        {['Training Gear', 'Match Jerseys', 'Institutional kits', 'Custom Uniforms', 'Team Hoodies'].map((item, idx) => {
                            const widths = ['81%', '70%', '55%', '45%', '32%'];
                            return (
                                <div key={item} className="relative">
                                    <div className="flex justify-between mb-2 items-end">
                                        <span className="text-xs font-bold text-slate-900 uppercase tracking-tight">{item}</span>
                                        <span className="text-[10px] font-black text-primary-blue">{widths[idx]}</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: widths[idx] }}
                                            transition={{ duration: 1, delay: idx * 0.1 }}
                                            className={cn("h-full rounded-full", idx % 2 === 0 ? "bg-primary-blue" : "bg-slate-900")} 
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};
