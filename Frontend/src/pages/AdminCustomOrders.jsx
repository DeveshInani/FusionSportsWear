import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { 
    CheckCircle, XCircle, Clock, Eye, 
    MessageSquare, User, Filter, ShieldCheck,
    Zap, Activity, Cpu, ArrowUpRight, X, Target
} from 'lucide-react';
import api from '@/services/api';
import { cn } from '@/utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

export const AdminCustomOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [adminNote, setAdminNote] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const res = await api.get('/custom-orders/');
            setOrders(res.data);
        } catch (err) {
            console.error("Failed to fetch custom orders", err);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (orderId, status) => {
        try {
            await api.put(`/custom-orders/${orderId}/status`, {
                status,
                admin_note: adminNote
            });
            setSelectedOrder(null);
            setAdminNote('');
            fetchOrders();
        } catch (err) {
            console.error("Failed to update status", err);
        }
    };

    const filteredOrders = orders.filter(o => 
        statusFilter === 'all' ? true : o.status === statusFilter
    );

    return (
        <DashboardLayout title="Custom Designs">
            {/* Header Section */}
            <div className="mb-10 px-8 py-10 bg-slate-950 rounded-[2.5rem] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary-blue/10 rounded-full blur-[120px] -mr-48 -mt-48 transition-transform group-hover:scale-110 duration-700" />
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-2xl relative overflow-hidden group">
                            <Cpu className="w-6 h-6 text-primary-blue group-hover:scale-110 transition-transform relative z-10" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black text-white tracking-tight mb-1">Custom <span className="text-primary-blue">Orders</span></h2>
                            <p className="text-slate-400 text-xs font-semibold tracking-wide uppercase">Review and manage bespoke design requests</p>
                        </div>
                    </div>

                    <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/10 gap-1">
                        {['all', 'pending', 'approved', 'rejected'].map(s => (
                            <button
                                key={s}
                                onClick={() => setStatusFilter(s)}
                                className={cn(
                                    "px-5 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all",
                                    statusFilter === s 
                                        ? "bg-primary-blue text-white shadow-lg shadow-primary-blue/20" 
                                        : "text-slate-400 hover:text-white"
                                )}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick KPI Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
                {[
                    { label: 'Total Inflow', value: orders.length, icon: Cpu, color: 'text-slate-900', bg: 'bg-slate-50' },
                    { label: 'Awaiting Action', value: orders.filter(o => o.status === 'pending').length, icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50' },
                    { label: 'Approved Queue', value: orders.filter(o => o.status === 'approved').length, icon: CheckCircle, color: 'text-primary-blue', bg: 'bg-primary-blue/5' },
                    { label: 'Archived / Rej.', value: orders.filter(o => o.status === 'rejected').length, icon: XCircle, color: 'text-red-500', bg: 'bg-red-50' },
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

            {/* Matrix Deployment */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-20">
                {filteredOrders.map(order => (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        key={order.id} 
                        className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden group hover:shadow-2xl transition-all duration-500"
                    >
                        <div className="aspect-[4/5] bg-slate-50 relative overflow-hidden flex items-center justify-center p-10 cursor-pointer" onClick={() => setSelectedOrder(order)}>
                            <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity" 
                                 style={{ backgroundImage: 'radial-gradient(#0079FF 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
                            
                            <img src={order.design_image} alt="Prototype" className="max-w-full max-h-full object-contain filter drop-shadow-2xl group-hover:scale-110 transition-transform duration-700 relative z-10" />
                            
                            <div className="absolute top-5 right-5 z-20">
                                <span className={cn(
                                    "px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-widest border backdrop-blur-md",
                                    order.status === 'approved' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' :
                                    order.status === 'rejected' ? 'bg-red-500/10 text-red-600 border-red-500/20' :
                                    'bg-amber-500/10 text-amber-600 border-amber-500/20'
                                )}>
                                    {order.status}
                                </span>
                            </div>
                        </div>

                        <div className="p-8">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight mb-1">{order.garment_type}</h4>
                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">ID: {String(order.id).slice(0, 8)}</p>
                                </div>
                                <div className="w-8 h-8 rounded-lg border-2 border-white shadow-lg" style={{ backgroundColor: order.garment_color }} />
                            </div>

                            <div className="flex items-center justify-between py-4 border-t border-slate-50">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">
                                        {order.customer_name?.[0] || 'U'}
                                    </div>
                                    <p className="text-[10px] font-bold text-slate-600 uppercase truncate max-w-[100px]">{order.customer_name || 'Anonymous'}</p>
                                </div>
                                <button 
                                    onClick={() => setSelectedOrder(order)}
                                    className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 hover:bg-primary-blue hover:text-white transition-all flex items-center justify-center shadow-sm"
                                >
                                    <ArrowUpRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Modal Overlay: Spec Analysis */}
            <AnimatePresence>
                {selectedOrder && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-slate-950/40 backdrop-blur-md z-[100] flex items-center justify-center p-6"
                    >
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            className="bg-white rounded-[3rem] shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col md:flex-row relative"
                        >
                            <button onClick={() => setSelectedOrder(null)} className="absolute top-8 right-8 p-3 bg-slate-100 hover:bg-red-500 hover:text-white rounded-xl transition-all z-[110]">
                                <X className="w-5 h-5" />
                            </button>

                            <div className="md:w-1/2 bg-slate-50 p-12 flex items-center justify-center relative">
                                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#0079FF 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                                <img src={selectedOrder.design_image} alt="Spec" className="max-w-full max-h-[60vh] object-contain drop-shadow-2xl relative z-10" />
                                <div className="absolute bottom-10 left-10 p-4 bg-white rounded-2xl shadow-xl flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg shadow-inner" style={{ backgroundColor: selectedOrder.garment_color }} />
                                    <div>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Garment Color</p>
                                        <p className="text-xs font-black text-slate-900 uppercase">{selectedOrder.garment_color}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="md:w-1/2 p-12 flex flex-col">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-8">
                                        <span className="w-6 h-0.5 bg-primary-blue rounded-full" />
                                        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Design Audit</h3>
                                    </div>

                                    <div className="space-y-6 mb-10">
                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="bg-slate-50 p-5 rounded-2xl">
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Submitted By</p>
                                                <p className="text-sm font-black text-slate-900 uppercase truncate">{selectedOrder.customer_name || 'Anonymous'}</p>
                                            </div>
                                            <div className="bg-slate-50 p-5 rounded-2xl">
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Garment Type</p>
                                                <p className="text-sm font-black text-primary-blue uppercase">{selectedOrder.garment_type}</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-3 gap-4">
                                            {selectedOrder.quantity && (
                                                <div className="bg-slate-50 p-4 rounded-2xl">
                                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Quantity</p>
                                                    <p className="text-sm font-black text-slate-900">{selectedOrder.quantity} Units</p>
                                                </div>
                                            )}
                                            {selectedOrder.purpose && (
                                                <div className="bg-slate-50 p-4 rounded-2xl">
                                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Purpose</p>
                                                    <p className="text-sm font-black text-slate-900 uppercase">{selectedOrder.purpose}</p>
                                                </div>
                                            )}
                                            {selectedOrder.material && (
                                                <div className="bg-slate-50 p-4 rounded-2xl">
                                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Material</p>
                                                    <p className="text-sm font-black text-slate-900 uppercase">{selectedOrder.material}</p>
                                                </div>
                                            )}
                                        </div>

                                        <div className="bg-slate-50 p-6 rounded-2xl">
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Customer Notes</p>
                                            <p className="text-xs text-slate-600 leading-relaxed font-medium">
                                                {selectedOrder.notes || 'No notes provided for this design.'}
                                            </p>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Admin Response</label>
                                            <textarea 
                                                value={adminNote}
                                                onChange={(e) => setAdminNote(e.target.value)}
                                                placeholder="Enter feedback or modification requirements..."
                                                className="w-full h-32 px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/10 resize-none transition-all"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-8 border-t border-slate-50">
                                    <button 
                                        onClick={() => handleUpdateStatus(selectedOrder.id, 'rejected')}
                                        className="flex-1 py-4 bg-red-50 text-red-600 font-bold text-xs uppercase tracking-widest rounded-2xl hover:bg-red-500 hover:text-white transition-all"
                                    >
                                        Reject
                                    </button>
                                    <button 
                                        onClick={() => handleUpdateStatus(selectedOrder.id, 'approved')}
                                        className="flex-1 py-4 bg-primary-blue text-white font-bold text-xs uppercase tracking-widest rounded-2xl hover:brightness-110 shadow-lg shadow-primary-blue/20 transition-all"
                                    >
                                        Approve Design
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {loading && (
                <div className="flex flex-col items-center justify-center py-40">
                    <div className="w-16 h-16 border-4 border-slate-100 border-t-primary-blue rounded-full animate-spin mb-6" />
                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-300 animate-pulse">Loading orders...</p>
                </div>
            )}

            {!loading && orders.length === 0 && (
                <div className="text-center py-32 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-200">
                        <Target className="w-8 h-8 opacity-20" />
                    </div>
                    <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">No Active Inflow</h3>
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-2">Custom design queue is currently empty</p>
                </div>
            )}
        </DashboardLayout>
    );
};
