import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DashboardLayout } from '../components/DashboardLayout';
import { Package, Clock, ShieldCheck, MessageSquare, Palette, ChevronRight, Download, Eye } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const StatCard = ({ label, value, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${color}`}>
                <Icon className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black text-primary-blue font-heading tracking-tight">{value}</span>
        </div>
        <p className="text-gray-500 text-sm font-medium">{label}</p>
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
            case 'responded': return 'text-emerald-600 bg-emerald-50 border border-emerald-100';
            case 'rejected':
            case 'closed': return 'text-slate-500 bg-slate-50 border border-slate-100';
            default: return 'text-gray-500 bg-gray-50';
        }
    };

    return (
        <DashboardLayout title="Customer Portal">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
                <div>
                    <h1 className="text-4xl font-black text-primary-blue font-heading mb-3 tracking-tighter">Welcome back, {user?.name || 'Partner'}</h1>
                    <p className="text-slate-500 font-medium">Track your institutional manufacturing pipeline.</p>
                </div>
                <Link 
                    to="/design-studio" 
                    className="px-8 py-4 bg-primary-blue text-white font-black uppercase text-xs tracking-widest rounded-xl flex items-center gap-3 hover:bg-accent-red transition-all shadow-xl shadow-primary-blue/20"
                >
                    <Palette className="w-5 h-5" /> Design Studio
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <StatCard label="Product Enquiries" value={stats.enquiries.toString().padStart(2, '0')} icon={MessageSquare} color="bg-blue-500" />
                <StatCard label="Custom Designs" value={stats.custom.toString().padStart(2, '0')} icon={Palette} color="bg-purple-500" />
                <StatCard label="Pending Review" value={stats.pending.toString().padStart(2, '0')} icon={Clock} color="bg-amber-400" />
                <StatCard label="Approved Designs" value={stats.approved.toString().padStart(2, '0')} icon={ShieldCheck} color="bg-emerald-500" />
            </div>

            {/* Tabs */}
            <div className="flex gap-8 border-b border-gray-100 mb-8">
                <button 
                    onClick={() => setActiveTab('enquiries')}
                    className={`pb-5 text-[11px] font-black uppercase tracking-[0.2em] transition-all relative ${
                        activeTab === 'enquiries' ? 'text-primary-blue' : 'text-slate-300 hover:text-slate-400'
                    }`}
                >
                    Standard Enquiries
                    {activeTab === 'enquiries' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-accent-red rounded-full" />}
                </button>
                <button 
                    onClick={() => setActiveTab('custom')}
                    className={`pb-5 text-[11px] font-black uppercase tracking-[0.2em] transition-all relative ${
                        activeTab === 'custom' ? 'text-primary-blue' : 'text-slate-300 hover:text-slate-400'
                    }`}
                >
                    Custom Designs
                    {activeTab === 'custom' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-accent-red rounded-full" />}
                </button>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                    {isLoading ? (
                        <div className="flex justify-center py-20">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-blue-dark"></div>
                        </div>
                    ) : activeTab === 'enquiries' ? (
                        /* Enquiries Table */
                        enquiries.length === 0 ? (
                            <div className="py-20 text-center">
                                <Package className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                                <p className="text-gray-400 font-medium">No standard enquiries found.</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Date</th>
                                            <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Product</th>
                                            <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Qty</th>
                                            <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {enquiries.map((enq) => (
                                            <tr key={enq.id} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-6 py-4 text-sm text-gray-400">{new Date(enq.created_at).toLocaleDateString()}</td>
                                                <td className="px-6 py-4 text-sm font-black text-primary-blue">{enq.product_name}</td>
                                                <td className="px-6 py-4 text-sm text-gray-600 font-medium">{enq.quantity}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${getStatusStyle(enq.status)}`}>
                                                        {enq.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )
                    ) : (
                        /* Custom Designs Table */
                        customOrders.length === 0 ? (
                            <div className="py-20 text-center">
                                <Palette className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                                 <p className="text-slate-400 font-medium">You haven't designed anything yet.</p>
                                <Link to="/design-studio" className="text-accent-red text-xs font-black uppercase tracking-widest mt-6 inline-block hover:underline">Go to Design Studio</Link>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Preview</th>
                                            <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Item</th>
                                            <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Color</th>
                                            <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                            <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {customOrders.map((order) => (
                                            <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="w-12 h-12 bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
                                                        <img src={order.design_image} alt="Mockup" className="w-full h-full object-contain" />
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm font-black text-primary-blue capitalize">{order.garment_type}</td>
                                                <td className="px-6 py-4">
                                                    <div className="w-4 h-4 rounded-full border border-gray-200" style={{ backgroundColor: order.garment_color }} />
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${getStatusStyle(order.status)}`}>
                                                        {order.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <a href={order.design_image} download={`design-${order.id}.png`} className="p-2 text-gray-400 hover:text-coffee-dark transition-colors inline-block">
                                                        <Download className="w-4 h-4" />
                                                    </a>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )
                    )}
                </div>

                {/* Support/Info Card */}
                <div className="flex flex-col gap-6">
                    <div className="bg-primary-blue rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl border border-white/5">
                        <Palette className="w-16 h-16 text-accent-red/20 absolute -right-2 -top-2 scale-150 rotate-12" />
                        <h3 className="text-2xl font-black font-heading mb-6 relative z-10 tracking-tight">Custom Studio</h3>
                        <p className="text-slate-300 text-sm mb-8 leading-relaxed relative z-10 font-medium">
                            Our design studio allows you to visualize your brand on our premium technical apparel.
                        </p>
                        <ul className="space-y-4 mb-10 relative z-10">
                            {['3D Mockups', 'Color Mapping', 'Logo Placement', 'Fabric Advice'].map(item => (
                                <li key={item} className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-accent-red">
                                    <ShieldCheck className="w-4 h-4" /> {item}
                                </li>
                            ))}
                        </ul>
                        <Link to="/design-studio" className="w-full py-5 bg-accent-red text-white font-black uppercase text-xs tracking-[0.2em] rounded-2xl flex items-center justify-center gap-3 hover:bg-white hover:text-primary-blue transition-all shadow-xl shadow-accent-red/20">
                            Open Studio <ChevronRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};
