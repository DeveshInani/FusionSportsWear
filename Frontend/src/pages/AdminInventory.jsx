import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Search, Box, Package, Plus, Eye, ArrowUpRight, Zap, AlertTriangle, CheckCircle2, MoreVertical } from 'lucide-react';
import api from '@/services/api';
import { cn } from '@/utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

export const AdminInventory = () => {
    const [items, setItems] = useState([]);
    const [search, setSearch] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchInventory = async () => {
            setIsLoading(true);
            try {
                const res = await api.get('/inventory/');
                setItems(res.data || []);
            } catch (err) {
                console.error('Failed to fetch inventory:', err);
                setItems([]);
            } finally {
                setIsLoading(false);
            }
        };
        fetchInventory();
    }, []);

    const filtered = items.filter(item =>
        item.name?.toLowerCase().includes(search.toLowerCase()) ||
        item.category?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <DashboardLayout title="Stock & Inventory">
            {/* Header Section */}
            <div className="mb-10 px-8 py-10 bg-slate-950 rounded-[2.5rem] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary-blue/10 rounded-full blur-[120px] -mr-48 -mt-48 transition-transform group-hover:scale-110 duration-700" />
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-2xl relative overflow-hidden group">
                            <Box className="w-6 h-6 text-primary-blue group-hover:scale-110 transition-transform relative z-10" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black text-white tracking-tight mb-1">Production <span className="text-primary-blue">Asset Hub</span></h2>
                            <p className="text-slate-400 text-xs font-semibold tracking-wide uppercase">Monitor stock levels and production resources</p>
                        </div>
                    </div>

                    <button className="flex items-center gap-3 px-6 py-4 bg-primary-blue text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-primary-blue/20">
                        <Plus className="w-4 h-4" />
                        Initialize Stock
                    </button>
                </div>
            </div>

            {/* Matrix Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
                {[
                    { label: 'Total Stocked', value: items.length, icon: Package, color: 'text-slate-900', bg: 'bg-slate-50' },
                    { label: 'Healthy Status', value: items.filter(i => i.quantity > 10).length, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'Critical Alert', value: items.filter(i => i.quantity <= 10 && i.quantity > 0).length, icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50' },
                    { label: 'Depleted Items', value: items.filter(i => i.quantity === 0).length, icon: Zap, color: 'text-red-500', bg: 'bg-red-50' },
                ].map((stat) => (
                    <div key={stat.label} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-5 group hover:shadow-lg transition-all duration-300">
                        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-colors shadow-sm", stat.bg, stat.color)}>
                            <stat.icon className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                            <h3 className="text-2xl font-black text-slate-900 tracking-tight">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Filters Bar */}
            <div className="mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search inventory assets..."
                        className="w-full pl-12 pr-6 py-4 bg-white border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/10 transition-all font-medium text-slate-600 placeholder:text-slate-300 shadow-sm"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                
                <div className="flex items-center gap-3 bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm">
                    {['All Assets', 'Apparel', 'Equipment', 'Fabric'].map((f, i) => (
                        <button key={f} className={cn(
                            "px-5 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all",
                            i === 0 ? "bg-slate-950 text-white shadow-lg" : "text-slate-400 hover:text-slate-900"
                        )}>
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Inventory Grid */}
            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-40">
                    <div className="w-12 h-12 border-4 border-slate-100 border-t-primary-blue rounded-full animate-spin mb-6" />
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300 animate-pulse">Fetching inventory pulse...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-20">
                    <AnimatePresence mode="popLayout">
                        {filtered.length > 0 ? filtered.map((item, idx) => (
                            <motion.div 
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.05 }}
                                key={item.id} 
                                className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
                            >
                                <div className="p-8">
                                    <div className="flex items-start justify-between mb-6">
                                        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-primary-blue group-hover:text-white transition-all shadow-inner">
                                            <Package className="w-5 h-5" />
                                        </div>
                                        <button className="p-2 text-slate-300 hover:text-slate-900 transition-colors">
                                            <MoreVertical className="w-5 h-5" />
                                        </button>
                                    </div>

                                    <div className="mb-6">
                                        <h3 className="text-base font-black text-slate-900 uppercase tracking-tight mb-1">{item.name}</h3>
                                        <span className="text-[9px] font-bold text-primary-blue uppercase tracking-widest px-2 py-1 bg-primary-blue/5 rounded-md inline-block">
                                            {item.category}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mb-8">
                                        <div className="bg-slate-50 p-4 rounded-2xl">
                                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Stock Level</p>
                                            <p className="text-lg font-black text-slate-900">{item.quantity}</p>
                                        </div>
                                        <div className={cn(
                                            "p-4 rounded-2xl flex flex-col justify-center",
                                            item.quantity === 0 ? "bg-red-50 text-red-600" :
                                            item.quantity <= 10 ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"
                                        )}>
                                            <p className="text-[9px] font-bold uppercase tracking-widest mb-1.5 opacity-60">Status</p>
                                            <p className="text-[10px] font-black uppercase tracking-tight">
                                                {item.quantity === 0 ? 'Depleted' : item.quantity <= 10 ? 'Critically Low' : 'Stable'}
                                            </p>
                                        </div>
                                    </div>

                                    <button className="w-full py-4 bg-slate-50 text-slate-400 font-bold text-[10px] uppercase tracking-widest rounded-2xl flex items-center justify-center gap-3 hover:bg-slate-950 hover:text-white transition-all group/btn">
                                        Monitor Item
                                        <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                    </button>
                                </div>
                                <div className="h-1.5 w-full bg-slate-50">
                                    <div 
                                        className={cn(
                                            "h-full transition-all duration-1000",
                                            item.quantity === 0 ? "bg-red-500 w-0" :
                                            item.quantity <= 10 ? "bg-amber-500 w-1/4" : "bg-emerald-500 w-full"
                                        )}
                                    />
                                </div>
                            </motion.div>
                        )) : (
                            <div className="col-span-full py-32 bg-white rounded-[3rem] border-2 border-dashed border-slate-100 text-center">
                                <Box className="w-16 h-16 text-slate-100 mx-auto mb-6" />
                                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Vault Empty</h3>
                                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-2 px-8">No inventory assets discovered matching your current parameters</p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            )}
        </DashboardLayout>
    );
};