import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { CheckCircle, XCircle, Clock, Eye, MessageSquare, User, Filter } from 'lucide-react';
import api from '../utils/api';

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
            alert("Failed to update status");
        }
    };

    const filteredOrders = orders.filter(o => 
        statusFilter === 'all' ? true : o.status === statusFilter
    );

    return (
        <DashboardLayout title="Custom Design Orders">
            {/* Stats / Filter Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div className="flex gap-4">
                    {['all', 'pending', 'approved', 'rejected'].map(s => (
                        <button
                            key={s}
                            onClick={() => setStatusFilter(s)}
                            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                                statusFilter === s ? 'bg-primary-blue text-white shadow-lg shadow-primary-blue/20' : 'bg-white border border-gray-100 text-slate-400 hover:bg-slate-50'
                            }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
                <div className="text-right">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Total Inbound</p>
                    <h2 className="text-2xl font-black font-heading text-primary-blue tracking-tight">{orders.length} Designs</h2>
                </div>
            </div>

            {/* Orders Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {filteredOrders.map(order => (
                    <div key={order.id} className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden group hover:shadow-xl transition-all duration-500">
                        {/* Design Preview */}
                        <div className="aspect-4/5 bg-gray-50 relative overflow-hidden flex items-center justify-center p-4">
                            <img src={order.design_image} alt="Custom Design" className="max-w-full max-h-full object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute top-4 right-4">
                                <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                                    order.status === 'approved' ? 'bg-green-100 text-green-700' :
                                    order.status === 'rejected' ? 'bg-red-100 text-red-700' :
                                    'bg-amber-100 text-amber-700'
                                }`}>
                                    {order.status}
                                </span>
                            </div>
                        </div>

                        {/* Order Info */}
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h4 className="font-black text-primary-blue capitalize tracking-tight">{order.garment_type}</h4>
                                    <p className="text-xs text-gray-400">ID: #CST-{order.id}</p>
                                </div>
                                <div className="w-6 h-6 rounded-full border border-gray-100 shadow-inner" style={{ backgroundColor: order.garment_color }} title={order.garment_color} />
                            </div>

                            <div className="space-y-3 mb-6">
                                <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                                    <Clock className="w-3 h-3" /> {new Date(order.created_at).toLocaleDateString()}
                                </div>
                                {order.notes && (
                                    <div className="bg-gray-50 p-3 rounded-xl text-xs text-gray-500 italic">
                                        "{order.notes}"
                                    </div>
                                )}
                            </div>

                            {order.status === 'pending' && (
                                <button 
                                    onClick={() => setSelectedOrder(order)}
                                    className="w-full py-4 bg-primary-blue text-white font-black uppercase text-xs tracking-widest rounded-xl flex items-center justify-center gap-3 hover:bg-accent-red transition-all shadow-lg shadow-primary-blue/10"
                                >
                                    <Eye className="w-5 h-5" /> Review Design
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {selectedOrder && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-4xl p-8 md:p-12 relative flex flex-col md:flex-row gap-10">
                        <button onClick={() => setSelectedOrder(null)} className="absolute top-8 right-8 p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <XCircle className="w-6 h-6 text-gray-400" />
                        </button>

                        {/* Preview side */}
                        <div className="md:w-1/2">
                            <div className="aspect-4/5 bg-gray-50 rounded-4xl p-6 flex items-center justify-center border border-gray-100">
                                <img src={selectedOrder.design_image} alt="Full Preview" className="max-w-full max-h-full object-contain drop-shadow-2xl" />
                            </div>
                        </div>

                        {/* Action side */}
                        <div className="md:w-1/2 space-y-8 flex flex-col justify-center">
                            <div>
                                <h2 className="text-3xl font-black text-primary-blue font-heading mb-2 tracking-tighter">Review Submission</h2>
                                <p className="text-slate-400 text-sm font-medium">Customer request for custom {selectedOrder.garment_type} production.</p>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Internal Review Note</label>
                                <textarea 
                                    value={adminNote}
                                    onChange={(e) => setAdminNote(e.target.value)}
                                    placeholder="Add feedback or approval notes for the customer..."
                                    className="w-full h-32 px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-primary-blue/20 outline-none resize-none text-sm"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <button 
                                    onClick={() => handleUpdateStatus(selectedOrder.id, 'rejected')}
                                    className="py-4 bg-red-50 text-red-600 font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-red-100 transition-all border border-red-100"
                                >
                                    <XCircle className="w-5 h-5" /> Decline
                                </button>
                                <button 
                                    onClick={() => handleUpdateStatus(selectedOrder.id, 'approved')}
                                    className="py-4 bg-green-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-green-600 transition-all shadow-lg shadow-green-500/20"
                                >
                                    <CheckCircle className="w-5 h-5" /> Approve
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {!loading && orders.length === 0 && (
                <div className="text-center py-20 bg-white rounded-[3rem] border border-gray-100 shadow-sm">
                    <Clock className="w-16 h-16 text-slate-100 mx-auto mb-6" />
                    <h3 className="text-xl font-black text-primary-blue font-heading tracking-tight">No custom orders yet</h3>
                    <p className="text-slate-400 text-sm mt-2 font-medium">Designs submitted by customers will appear here.</p>
                </div>
            )}
        </DashboardLayout>
    );
};
