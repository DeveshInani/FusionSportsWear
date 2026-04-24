import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import {
    Clock, Search, Filter, MessageSquare, User, Package,
    Calendar, ChevronRight, CheckCircle, XCircle, Trash2,
    MoreVertical, Eye, AlertCircle, RefreshCw, X, Phone,
    Target, Activity, Zap, ArrowUpRight
} from 'lucide-react';
import api from '@/services/api';
import { cn } from '@/utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

export const AdminEnquiries = () => {
    const [enquiries, setEnquiries] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [responseText, setResponseText] = useState('');
    const [isResponding, setIsResponding] = useState(false);
    const [selectedEnquiry, setSelectedEnquiry] = useState(null);
    const [isDeleting, setIsDeleting] = useState(null);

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
            setIsDeleting(null);
        }
    };

    const handleResponse = async () => {
        if (!responseText.trim()) return;
        
        setIsResponding(true);
        try {
            await api.patch(`/enquiries/${selectedEnquiry.id}/response`, { response: responseText });
            setEnquiries(enquiries.map(e => e.id === selectedEnquiry.id ? { ...e, response: responseText, status: 'responded' } : e));
            setSelectedEnquiry({ ...selectedEnquiry, response: responseText, status: 'responded' });
            setResponseText('');
        } catch (error) {
            console.error('Failed to send response:', error);
        } finally {
            setIsResponding(false);
        }
    };

    const filteredEnquiries = enquiries.filter(e =>
        e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (e.product_name && e.product_name.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const getStatusStyles = (status) => {
        switch (status) {
            case 'pending': return 'text-amber-600 bg-amber-50 border-amber-100';
            case 'responded': return 'text-primary-blue bg-primary-blue/5 border-primary-blue/10';
            case 'closed': return 'text-slate-400 bg-slate-50 border-slate-100';
            default: return 'text-gray-500 bg-gray-50 border-gray-100';
        }
    };

    return (
        <DashboardLayout title="Enquiries">
            {/* Header / Search Area */}
            <div className="mb-10 px-8 py-10 bg-slate-950 rounded-[2.5rem] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary-blue/10 rounded-full blur-[120px] -mr-48 -mt-48 transition-transform group-hover:scale-110 duration-700" />
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-2xl relative overflow-hidden group">
                            <MessageSquare className="w-6 h-6 text-primary-blue group-hover:scale-110 transition-transform relative z-10" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black text-white tracking-tight mb-1">Customer <span className="text-primary-blue">Feed</span></h2>
                            <p className="text-slate-400 text-xs font-semibold tracking-wide uppercase">Manage institutional & bulk enquiries</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 w-full lg:w-auto">
                        <div className="relative flex-1 lg:w-80">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search by name, email or product..."
                                className="w-full pl-12 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/50 transition-all placeholder:text-slate-500"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <button 
                            onClick={fetchEnquiries}
                            className={cn(
                                "w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary-blue transition-all",
                                isLoading && "cursor-not-allowed opacity-50"
                            )}
                        >
                            <RefreshCw className={cn("w-5 h-5", isLoading && "animate-spin")} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Quick KPI Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
                {[
                    { label: 'Total Enquiries', value: enquiries.length, icon: MessageSquare, color: 'text-slate-900', bg: 'bg-slate-50' },
                    { label: 'Pending Response', value: enquiries.filter(e => e.status === 'pending').length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
                    { label: 'Responded', value: enquiries.filter(e => e.status === 'responded').length, icon: CheckCircle, color: 'text-primary-blue', bg: 'bg-primary-blue/5' },
                    { label: 'Closed Cases', value: enquiries.filter(e => e.status === 'closed').length, icon: XCircle, color: 'text-slate-400', bg: 'bg-slate-50' },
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

            {/* List View */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-start">
                <div className="xl:col-span-8">
                    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-slate-50/50 border-b border-slate-100">
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Product / Inquiry</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                                        <th className="px-8 py-5 text-right"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {isLoading ? (
                                        <tr>
                                            <td colSpan="4" className="py-24 text-center">
                                                <RefreshCw className="w-8 h-8 text-primary-blue animate-spin mx-auto mb-4" />
                                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Synchronizing Data...</p>
                                            </td>
                                        </tr>
                                    ) : filteredEnquiries.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" className="py-24 text-center text-slate-300 font-medium">No results found for your search.</td>
                                        </tr>
                                    ) : filteredEnquiries.map((enquiry) => (
                                        <tr
                                            key={enquiry.id}
                                            className={cn(
                                                "group hover:bg-slate-50/50 transition-all cursor-pointer",
                                                selectedEnquiry?.id === enquiry.id && "bg-slate-50"
                                            )}
                                            onClick={() => setSelectedEnquiry(enquiry)}
                                        >
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-11 h-11 bg-slate-900 rounded-xl flex items-center justify-center text-white text-sm font-black group-hover:bg-primary-blue transition-colors">
                                                        {enquiry.name?.[0] || 'E'}
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-bold text-slate-900 uppercase tracking-tight leading-none mb-1.5">{enquiry.name}</p>
                                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{enquiry.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-primary-blue/10 transition-colors">
                                                        <Package className="w-3.5 h-3.5 text-primary-blue" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-bold text-slate-900 uppercase tracking-tight">{enquiry.product_name || 'General'}</p>
                                                        <p className="text-[9px] font-black text-primary-blue uppercase tracking-widest">{enquiry.quantity} Units</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="relative inline-block" onClick={e => e.stopPropagation()}>
                                                    <select
                                                        value={enquiry.status}
                                                        onChange={(e) => handleStatusUpdate(enquiry.id, e.target.value)}
                                                        className={cn(
                                                            "appearance-none pl-4 pr-10 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border focus:outline-none transition-all",
                                                            getStatusStyles(enquiry.status)
                                                        )}
                                                    >
                                                        <option value="pending">Pending</option>
                                                        <option value="responded">Responded</option>
                                                        <option value="closed">Closed</option>
                                                    </select>
                                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                                                        <Filter className="w-2.5 h-2.5" />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <div className="flex items-center justify-end">
                                                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-slate-50 text-slate-300 group-hover:bg-primary-blue group-hover:text-white transition-all shadow-sm">
                                                        <ChevronRight className="w-4 h-4" />
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="xl:col-span-4 flex flex-col gap-8">
                    <AnimatePresence mode="wait">
                        {selectedEnquiry ? (
                            <motion.div
                                key="details"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-slate-950 p-10 rounded-[3rem] text-white border border-white/5 shadow-2xl relative overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-blue/10 blur-[100px] rounded-full -mr-32 -mt-32 transition-transform group-hover:scale-110 duration-700" />
                                
                                <div className="relative z-10">
                                    <div className="flex items-center justify-between mb-10 pb-6 border-b border-white/5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-6 h-0.5 bg-primary-blue rounded-full" />
                                            <h3 className="text-lg font-black tracking-tight uppercase text-white">Full Inquiry</h3>
                                        </div>
                                        <button onClick={() => setSelectedEnquiry(null)} className="p-2.5 bg-white/5 hover:bg-red-500 rounded-xl transition-all">
                                            <X className="w-4 h-4 text-white" />
                                        </button>
                                    </div>

                                    <div className="space-y-8">
                                        <div className="p-8 bg-white/5 border border-white/5 rounded-[2rem] relative group/msg overflow-hidden">
                                            <div className="absolute top-4 right-4 opacity-10 group-hover/msg:opacity-100 transition-opacity">
                                                <MessageSquare className="w-12 h-12 text-primary-blue" />
                                            </div>
                                            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-4">Customer Message</p>
                                            <p className="text-xs leading-relaxed text-slate-200 font-medium relative z-10">
                                                "{selectedEnquiry.message}"
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="p-5 bg-white/5 border border-white/5 rounded-2xl">
                                                <p className="text-[9px] font-black text-primary-blue uppercase tracking-widest mb-2">Timestamp</p>
                                                <p className="text-xs font-bold text-white">{new Date(selectedEnquiry.created_at).toLocaleDateString()}</p>
                                            </div>
                                            <div className="p-5 bg-white/5 border border-white/5 rounded-2xl">
                                                <p className="text-[9px] font-black text-primary-blue uppercase tracking-widest mb-2">Volume</p>
                                                <p className="text-xs font-bold text-white uppercase tracking-tight">{selectedEnquiry.quantity} Units</p>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            {selectedEnquiry.phone && (
                                                <div className="flex items-center justify-between p-5 bg-white/5 border border-white/5 rounded-2xl group/line hover:bg-white/10 transition-all cursor-default">
                                                    <div className="flex items-center gap-3">
                                                        <Phone className="w-3.5 h-3.5 text-primary-blue group-hover/line:rotate-12 transition-transform" />
                                                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Phone</span>
                                                    </div>
                                                    <span className="text-xs font-black text-white">{selectedEnquiry.phone}</span>
                                                </div>
                                            )}
                                        </div>

                                        {selectedEnquiry.response && (
                                            <div className="p-8 bg-green-500/10 border border-green-500/20 rounded-[2rem] relative group/msg overflow-hidden">
                                                <div className="absolute top-4 right-4 opacity-10 group-hover/msg:opacity-100 transition-opacity">
                                                    <CheckCircle className="w-12 h-12 text-green-500" />
                                                </div>
                                                <p className="text-[9px] font-black text-green-400 uppercase tracking-widest mb-4">Your Response</p>
                                                <p className="text-xs leading-relaxed text-green-100 font-medium relative z-10">
                                                    "{selectedEnquiry.response}"
                                                </p>
                                                {selectedEnquiry.response_date && (
                                                    <p className="text-[8px] font-bold text-green-300 uppercase tracking-widest mt-4">
                                                        Responded on {new Date(selectedEnquiry.response_date).toLocaleDateString()}
                                                    </p>
                                                )}
                                            </div>
                                        )}

                                        <div className="flex flex-col gap-3 pt-4">
                                            {!selectedEnquiry.response && (
                                                <div className="space-y-3">
                                                    <textarea
                                                        value={responseText}
                                                        onChange={(e) => setResponseText(e.target.value)}
                                                        placeholder="Type your response to this enquiry..."
                                                        className="w-full p-5 bg-white/5 border border-white/10 rounded-2xl text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-blue/50 transition-all resize-none"
                                                        rows="4"
                                                    />
                                                    <button
                                                        onClick={handleResponse}
                                                        disabled={!responseText.trim() || isResponding}
                                                        className="w-full py-4 bg-primary-blue text-white font-black rounded-2xl shadow-xl shadow-primary-blue/20 flex items-center justify-center gap-3 text-[10px] uppercase tracking-widest hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                                    >
                                                        {isResponding ? 'Sending...' : 'Send Response'}
                                                        <ArrowUpRight className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            )}

                                            <button
                                                className="w-full py-5 bg-primary-blue text-white font-black rounded-2xl shadow-xl shadow-primary-blue/20 flex items-center justify-center gap-3 text-[10px] uppercase tracking-widest hover:brightness-110 active:scale-[0.98] transition-all group/btn"
                                                onClick={() => window.location.href = `mailto:${selectedEnquiry.email}`}
                                            >
                                                Send Email <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                            </button>
                                            
                                            <button
                                                className="w-full py-5 bg-white/5 text-slate-400 font-black rounded-2xl border border-white/5 flex items-center justify-center gap-3 text-[10px] uppercase tracking-widest hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/10 transition-all"
                                                onClick={() => handleDelete(selectedEnquiry.id)}
                                                disabled={isDeleting === selectedEnquiry.id}
                                            >
                                                <Trash2 className={cn("w-4 h-4", isDeleting === selectedEnquiry.id && "animate-spin")} />
                                                Archive Record
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="bg-white p-12 rounded-[3.5rem] border-2 border-dashed border-slate-100 text-center flex flex-col items-center justify-center min-h-[400px]">
                                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 text-slate-200">
                                    <Target className="w-8 h-8 opacity-20" />
                                </div>
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">No Active Selection</h4>
                                <p className="text-slate-300 text-[10px] font-medium max-w-[180px] leading-relaxed">Please choose an enquiry from the left panel to review details.</p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </DashboardLayout>
    );
};
