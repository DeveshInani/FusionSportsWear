import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import {
    Clock, Search, Filter, MessageSquare, User, Package,
    Calendar, ChevronRight, CheckCircle, XCircle, Trash2,
    MoreVertical, Eye, AlertCircle, RefreshCw, X, Phone
} from 'lucide-react';
import api from '../utils/api';
import { cn } from '../utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

export const AdminEnquiries = () => {
    const [enquiries, setEnquiries] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedEnquiry, setSelectedEnquiry] = useState(null);
    const [isDeleting, setIsDeleting] = useState(null); // id of enquiry being deleted

    const fetchEnquiries = async () => {
        setIsLoading(true);
        try {
            const response = await api.get('/enquiries/');
            setEnquiries(response.data);
        } catch (error) {
            console.error('Failed to fetch enquiries:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchEnquiries();
    }, []);

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            await api.patch(`/enquiries/${id}/status`, { status: newStatus });
            setEnquiries(enquiries.map(e => e.id === id ? { ...e, status: newStatus } : e));
            if (selectedEnquiry?.id === id) {
                setSelectedEnquiry({ ...selectedEnquiry, status: newStatus });
            }
        } catch (error) {
            console.error('Failed to update status:', error);
            alert('Failed to update status. Please try again.');
        }
    };

    const handleDelete = async (id) => {
        setIsDeleting(id);
        try {
            await api.delete(`/enquiries/${id}`);
            setEnquiries(enquiries.filter(e => e.id !== id));
            setIsDeleting(null);
            setSelectedEnquiry(null);
        } catch (error) {
            console.error('Failed to delete enquiry:', error);
            alert('Failed to delete enquiry.');
            setIsDeleting(null);
        }
    };

    const filteredEnquiries = enquiries.filter(e =>
        e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (e.product_name && e.product_name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (e.message && e.message.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const getStatusStyles = (status) => {
        switch (status) {
            case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'responded': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
            case 'closed': return 'bg-slate-100 text-slate-500 border-slate-200';
            default: return 'bg-gray-100 text-gray-500 border-gray-200';
        }
    };

    return (
        <DashboardLayout title="Enquiry Management">
            {/* Header Area */}
            <div className="mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div>
                    <div className="flex items-center gap-4 mb-3">
                        <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm">
                            <MessageSquare className="w-6 h-6 text-accent-red" />
                        </div>
                        <h1 className="text-4xl font-black text-primary-blue font-heading tracking-tighter">Institutional Access</h1>
                    </div>
                    <p className="text-slate-400 font-medium">Review and manage institutional enquiries from your client network.</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5 group-focus-within:text-accent-red transition-colors" />
                        <input
                            type="text"
                            placeholder="Filter by name, email or product..."
                            className="w-full lg:w-96 pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-[1.25rem] text-sm focus:outline-none focus:ring-4 focus:ring-primary-blue/5 transition-all font-medium placeholder:text-slate-300 shadow-sm"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={fetchEnquiries}
                        className="p-3 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors text-gray-400"
                    >
                        <RefreshCw className={cn("w-5 h-5", isLoading && "animate-spin")} />
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-10 items-start">
                {/* Table Section */}
                <div className="xl:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/20 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50 border-b border-gray-100 uppercase tracking-[0.2em]">
                                    <th className="px-8 py-6 text-left text-[10px] font-black text-gray-400">Client Info</th>
                                    <th className="px-8 py-6 text-left text-[10px] font-black text-gray-400">Target</th>
                                    <th className="px-8 py-6 text-center text-[10px] font-black text-gray-400">Qty</th>
                                    <th className="px-8 py-6 text-left text-[10px] font-black text-gray-400">Status</th>
                                    <th className="px-8 py-6 text-right"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {isLoading ? (
                                    <tr>
                                        <td colSpan="5" className="py-20 text-center">
                                            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-blue"></div>
                                        </td>
                                    </tr>
                                ) : filteredEnquiries.map((enquiry) => (
                                    <tr
                                        key={enquiry.id}
                                        className={cn(
                                            "hover:bg-primary-blue/[0.02] transition-all group cursor-pointer",
                                            selectedEnquiry?.id === enquiry.id && "bg-slate-50"
                                        )}
                                        onClick={() => setSelectedEnquiry(enquiry)}
                                    >
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-14 h-14 bg-white border-2 border-slate-100 rounded-2xl flex items-center justify-center text-primary-blue font-black text-xl shadow-sm">
                                                    {enquiry.name[0]}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-primary-blue tracking-tight">{enquiry.name}</p>
                                                    <p className="text-xs text-slate-400 font-medium">{enquiry.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-2">
                                                <Package className="w-4 h-4 text-accent-red opacity-40" />
                                                <div>
                                                    <p className="text-sm font-black text-primary-blue tracking-tight">{enquiry.product_name || 'General Quote'}</p>
                                                    <span className="text-[10px] font-black text-accent-red uppercase tracking-widest">{enquiry.product_group || 'Service'}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            <span className="px-4 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-xs font-black text-primary-blue">
                                                {enquiry.quantity}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <select
                                                value={enquiry.status}
                                                onChange={(e) => {
                                                    e.stopPropagation();
                                                    handleStatusUpdate(enquiry.id, e.target.value);
                                                }}
                                                onClick={(e) => e.stopPropagation()}
                                                className={cn(
                                                    "px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all outline-none",
                                                    getStatusStyles(enquiry.status)
                                                )}
                                            >
                                                <option value="pending">🟡 Pending</option>
                                                <option value="responded">🟢 Responded</option>
                                                <option value="closed">⚪ Closed</option>
                                            </select>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    className="p-2.5 text-slate-300 hover:text-primary-blue transition-colors"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setSelectedEnquiry(enquiry);
                                                    }}
                                                >
                                                    <Eye className="w-5 h-5" />
                                                </button>
                                                <button
                                                    className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        if (window.confirm('Delete this enquiry permanently?')) {
                                                            handleDelete(enquiry.id);
                                                        }
                                                    }}
                                                    disabled={isDeleting === enquiry.id}
                                                >
                                                    {isDeleting === enquiry.id ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Trash2 className="w-5 h-5" />}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Info Panel Section */}
                <AnimatePresence mode="wait">
                    {selectedEnquiry ? (
                        <motion.div
                            key="details"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/20 sticky top-10"
                        >
                            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-50">
                                <h3 className="text-xl font-black text-primary-blue font-heading tracking-tight">Inquiry Detail</h3>
                                <button onClick={() => setSelectedEnquiry(null)} className="p-2 hover:bg-slate-50 rounded-full transition-colors">
                                    <X className="w-6 h-6 text-slate-400" />
                                </button>
                            </div>

                            <div className="space-y-8">
                                <div>
                                    <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest block mb-4">Message from Client</label>
                                    <div className="p-6 bg-gray-50 rounded-3xl text-sm leading-relaxed text-gray-600 italic border border-gray-100">
                                        "{selectedEnquiry.message}"
                                    </div>
                                </div>

                                 <div className="grid grid-cols-2 gap-6">
                                    <div className="p-5 bg-slate-50 rounded-[1.5rem] border border-slate-100 shadow-inner">
                                        <label className="text-[10px] font-black text-primary-blue uppercase tracking-[0.2em] block mb-2">Received On</label>
                                        <p className="text-sm font-black text-slate-700">{new Date(selectedEnquiry.created_at).toLocaleDateString()}</p>
                                    </div>
                                    <div className="p-5 bg-accent-red/[0.03] rounded-[1.5rem] border border-accent-red/10 shadow-inner">
                                        <label className="text-[10px] font-black text-accent-red uppercase tracking-[0.2em] block mb-2">Target Qty</label>
                                        <p className="text-sm font-black text-accent-red">{selectedEnquiry.quantity} Units</p>
                                    </div>
                                </div>

                                 {selectedEnquiry.phone && (
                                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                        <Phone className="w-4 h-4 text-gray-400" />
                                        <span className="text-sm font-bold text-primary-blue">{selectedEnquiry.phone}</span>
                                    </div>
                                )}

                                <div className="pt-6 border-t border-gray-50">
                                    <button
                                        className="w-full py-4 bg-primary-blue text-white font-black rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all text-sm uppercase tracking-widest hover:bg-accent-red"
                                        onClick={() => window.location.href = `mailto:${selectedEnquiry.email}`}
                                    >
                                        Draft Reply Email
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <div className="bg-gray-50/50 p-12 rounded-[2.5rem] border-2 border-dashed border-gray-200 text-center">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-gray-200 shadow-sm">
                                <Eye className="w-8 h-8" />
                            </div>
                            <h4 className="text-lg font-bold text-gray-400 mb-2 font-heading">Analytical View</h4>
                            <p className="text-gray-300 text-sm">Select an inquiry from the left to view detailed requirements and specifications.</p>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </DashboardLayout>
    );
};
