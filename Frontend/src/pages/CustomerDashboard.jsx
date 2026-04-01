import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { 
    Package, Clock, ShieldCheck, MessageSquare, Palette, 
    ChevronRight, Download, Eye, Zap, Activity, 
    Layers, Cpu, ArrowUpRight
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Link } from 'react-router-dom';
import api from '@/services/api';

const StatCard = ({ label, value, icon: Icon, color, trend }) => (
    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/20 relative overflow-hidden group hover:-translate-y-1 transition-all">
        <div className={`absolute top-0 right-0 w-32 h-32 ${color}/5 blur-[60px] rounded-full -mr-16 -mt-16 group-hover:bg-primary-blue/10 transition-colors`} />
        <div className="flex justify-between items-start mb-6 relative z-10">
            <div className={`p-4 rounded-2xl ${color} shadow-lg shadow-current/20 text-white`}>
                <Icon className="w-5 h-5" />
            </div>
            <div className="text-right">
                <span className="text-3xl font-black text-slate-900 tracking-tighter block leading-none">{value}</span>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-2">{label}</p>
            </div>
        </div>
        <div className="flex items-center gap-2 pt-4 border-t border-slate-50 relative z-10">
            <Activity className="w-3 h-3 text-primary-blue" />
            <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Status: Active</span>
        </div>
    </div>
);

export const CustomerDashboard = () => {
    const { user } = useAuth();
    const [enquiries, setEnquiries] = useState([]);
    const [customOrders, setCustomOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('enquiries');

    useEffect(() => {
        const fetchData = async () => {
            if (!user?.id) return;
            try {
                const [enqRes, customRes] = await Promise.all([
                    api.get(`/enquiries/user/${user.id}`),
                    api.get('/custom-orders/me')
                ]);
                setEnquiries(enqRes.data);
                setCustomOrders(customRes.data);
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, [user]);

    const stats = {
        enquiries: enquiries.length,
        custom: customOrders.length,
        pending: enquiries.filter(e => e.status === 'pending').length + customOrders.filter(o => o.status === 'pending').length,
        approved: customOrders.filter(o => o.status === 'approved').length
    };

    const getStatusStyle = (status) => {
        switch(status) {
            case 'pending': return 'text-amber-600 bg-amber-50 border border-amber-100';
            case 'approved': 
            case 'responded': return 'text-primary-blue bg-primary-blue/5 border border-primary-blue/10';
            case 'rejected':
            case 'closed': return 'text-slate-400 bg-slate-50 border border-slate-100';
            default: return 'text-gray-500 bg-gray-50';
        }
    };

    return (
        <DashboardLayout title="Customer Dashboard">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                <StatCard label="Your Inquiries" value={stats.enquiries.toString().padStart(2, '0')} icon={MessageSquare} color="bg-primary-blue" />
                <StatCard label="Custom Designs" value={stats.custom.toString().padStart(2, '0')} icon={Layers} color="bg-slate-900" />
                <StatCard label="Pending Items" value={stats.pending.toString().padStart(2, '0')} icon={Clock} color="bg-accent-red" />
                <StatCard label="Approved Orders" value={stats.approved.toString().padStart(2, '0')} icon={ShieldCheck} color="bg-emerald-500" />
            </div>

            <div className="grid lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8 flex flex-col gap-8">
                    <div className="flex p-1.5 bg-slate-50 rounded-2xl border border-slate-100 w-fit">
                        <button 
                            onClick={() => setActiveTab('enquiries')}
                            className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                activeTab === 'enquiries' ? 'bg-white text-primary-blue shadow-lg shadow-slate-200/50' : 'text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            My Inquiries
                        </button>
                        <button 
                            onClick={() => setActiveTab('custom')}
                            className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                activeTab === 'custom' ? 'bg-white text-primary-blue shadow-lg shadow-slate-200/50' : 'text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            Custom Designs
                        </button>
                    </div>

                    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/20 overflow-hidden relative">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-blue to-accent-red" />
                        
                        {isLoading ? (
                            <div className="py-24 flex flex-col items-center gap-4">
                                <Cpu className="w-8 h-8 text-primary-blue animate-pulse" />
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">Loading your data...</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-slate-50/50 border-b border-slate-50">
                                            <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Product Name</th>
                                            {activeTab === 'enquiries' ? (
                                                <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Quantity</th>
                                            ) : (
                                                <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Specifications</th>
                                            )}
                                            <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
                                            <th className="px-10 py-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {(activeTab === 'enquiries' ? enquiries : customOrders).map((item) => (
                                            <tr key={item.id} className="group hover:bg-slate-50/30 transition-all">
                                                <td className="px-10 py-8">
                                                    <div className="flex items-center gap-6">
                                                        {activeTab === 'custom' && (
                                                            <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 overflow-hidden group-hover:scale-110 transition-transform p-1">
                                                                <img src={item.design_image} alt="Mockup" className="w-full h-full object-contain" />
                                                            </div>
                                                        )}
                                                        <div>
                                                            <p className="text-sm font-black text-slate-900 tracking-tight uppercase leading-none mb-2">
                                                                {activeTab === 'enquiries' ? item.product_name : item.garment_type}
                                                            </p>
                                                            <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{new Date(item.created_at).toLocaleDateString()} // ID-{item.id.toString().slice(-4)}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-10 py-8">
                                                    <div className="flex items-center gap-2">
                                                        {activeTab === 'enquiries' ? (
                                                            <span className="text-[11px] font-black text-slate-700 tracking-widest">{item.quantity} units</span>
                                                        ) : (
                                                            <div className="flex items-center gap-2">
                                                                <div className="w-3 h-3 rounded-full border border-slate-200" style={{ backgroundColor: item.garment_color }} />
                                                                <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest">{item.garment_color}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-10 py-8">
                                                    <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest ${getStatusStyle(item.status)}`}>
                                                        {item.status}
                                                    </span>
                                                </td>
                                                <td className="px-10 py-8 text-right">
                                                    <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-primary-blue hover:text-white transition-all shadow-sm">
                                                        <ArrowUpRight className="w-4 h-4" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-8">
                    <div className="bg-slate-950 rounded-[3rem] p-12 text-white relative overflow-hidden group shadow-2xl">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-blue/10 blur-[80px] rounded-full -mr-32 -mt-32 group-hover:bg-primary-blue/20 transition-all" />
                        <div className="relative z-10">
                            <div className="w-16 h-1 bg-accent-red rounded-full mb-10" />
                            <h3 className="text-3xl font-black tracking-tighter uppercase mb-6 leading-none text-white">Manufacturing <br /><span className="text-primary-blue">Info</span></h3>
                            <p className="text-slate-400 text-sm font-medium leading-relaxed mb-10">
                                Real-time monitoring of your production status and project details.
                            </p>
                            <div className="space-y-6 mb-12">
                                 {[
                                    { label: 'Response Time', value: 'Instant', icon: Activity },
                                    { label: 'Privacy', value: 'Secured', icon: ShieldCheck },
                                    { label: 'Production', value: 'Ready', icon: Zap }
                                ].map(item => (
                                    <div key={item.label} className="flex items-center justify-between p-5 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all">
                                        <div className="flex items-center gap-4">
                                            <item.icon className="w-4 h-4 text-primary-blue" />
                                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{item.label}</span>
                                        </div>
                                        <span className="text-[10px] font-black text-white tracking-widest">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                            <Link to="/design-studio" className="w-full py-6 bg-primary-blue text-white rounded-[1.5rem] flex items-center justify-center gap-4 font-black uppercase text-[11px] tracking-[0.3em] shadow-2xl shadow-primary-blue/20 hover:bg-white hover:text-slate-900 transition-all group">
                                Open Design Studio <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </Link>
                        </div>
                    </div>

                    <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-xl shadow-slate-200/20">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 bg-slate-50 rounded-xl">
                                <MessageSquare className="w-5 h-5 text-primary-blue" />
                            </div>
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900">Help & Support</h4>
                        </div>
                        <p className="text-[11px] text-slate-500 font-medium leading-relaxed mb-8">Our support team is available to assist you with any questions or orders.</p>
                        <button className="w-full py-4 bg-slate-950 text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-primary-blue transition-all">
                            Contact Support
                        </button>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};
