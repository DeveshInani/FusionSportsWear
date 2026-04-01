import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import {
    CalendarCheck, Search, Filter, Clock, User, Phone,
    CheckCircle2, XCircle, AlertCircle, Plus, Edit2, Trash2,
    ChevronDown, MoreVertical, RefreshCw, Download, X
} from 'lucide-react';
import api from '@/services/api';
import { cn } from '@/utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

const AttendanceCard = ({ record, onEdit, onDelete }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700" />
            
            <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                        <div className="w-11 h-11 bg-slate-900 rounded-xl flex items-center justify-center text-white text-sm font-black group-hover:bg-primary-blue transition-colors">
                            {record.staff_name?.[0] || 'A'}
                        </div>
                        <div>
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight leading-none mb-1">{record.staff_name}</h3>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{record.position || 'Staff'}</p>
                        </div>
                    </div>
                    <div className={cn(
                        "px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest border transition-colors",
                        record.status === 'present' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                        record.status === 'absent' ? 'bg-red-50 text-red-600 border-red-100' :
                        'bg-amber-50 text-amber-600 border-amber-100'
                    )}>
                        {record.status}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8 pt-6 border-t border-slate-50">
                    <div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Check In</p>
                        <p className="text-xs font-black text-slate-900">{record.status === 'present' ? (record.check_in || '09:00 AM') : '--:--'}</p>
                    </div>
                    <div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Check Out</p>
                        <p className="text-xs font-black text-slate-900">{record.status === 'present' ? (record.check_out || 'Active') : '--:--'}</p>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => onEdit(record)}
                        className="flex-1 py-3 bg-slate-50 text-slate-400 font-bold rounded-xl hover:bg-primary-blue hover:text-white transition-all flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest"
                    >
                        <Edit2 className="w-3.5 h-3.5" /> Modify
                    </button>
                    <button
                        onClick={() => onDelete(record.id)}
                        className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export const AdminAttendance = () => {
    const [attendance, setAttendance] = useState([]);
    const [staff, setStaff] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingRecord, setEditingRecord] = useState(null);
    const [formData, setFormData] = useState({
        staff_id: '',
        date: selectedDate,
        status: 'present',
        check_in: '09:00',
        check_out: '17:30'
    });

    useEffect(() => {
        fetchAttendance();
        fetchStaff();
    }, [selectedDate]);

    const fetchAttendance = async () => {
        try {
            const response = await api.get('/attendance/', {
                params: { date: selectedDate }
            });
            setAttendance(response.data);
        } catch (error) {
            console.error('Failed to fetch attendance:', error);
        }
    };

    const fetchStaff = async () => {
        try {
            const response = await api.get('/staff/');
            setStaff(response.data);
            setIsLoading(false);
        } catch (error) {
            console.error('Failed to fetch staff:', error);
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingRecord) {
                await api.patch(`/attendance/${editingRecord.id}`, formData);
                setAttendance(attendance.map(a => a.id === editingRecord.id ? { ...a, ...formData } : a));
            } else {
                const response = await api.post('/attendance/', formData);
                const newRecord = response.data;
                
                // Check if this record already exists in local state (due to backend upsert)
                setAttendance(prev => {
                    const exists = prev.find(a => a.id === newRecord.id);
                    if (exists) {
                        return prev.map(a => a.id === newRecord.id ? newRecord : a);
                    }
                    return [...prev, newRecord];
                });
            }
            setIsModalOpen(false);
            setEditingRecord(null);
            setFormData({ staff_id: '', date: selectedDate, status: 'present', check_in: '09:00', check_out: '17:30' });
        } catch (error) {
            console.error('Failed to save attendance:', error);
        }
    };

    const handleEdit = (record) => {
        setEditingRecord(record);
        setFormData({
            staff_id: record.staff_id,
            date: record.date,
            status: record.status,
            check_in: record.check_in,
            check_out: record.check_out
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this attendance record?')) {
            try {
                await api.delete(`/attendance/${id}`);
                setAttendance(attendance.filter(a => a.id !== id));
            } catch (error) {
                console.error('Failed to delete attendance:', error);
            }
        }
    };

    const filteredAttendance = attendance.filter(record =>
        record.staff_name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <DashboardLayout title="Attendance">
            {/* Header Section */}
            <div className="mb-10 px-8 py-10 bg-slate-950 rounded-[2.5rem] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary-blue/10 rounded-full blur-[120px] -mr-48 -mt-48 transition-transform group-hover:scale-110 duration-700" />
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-2xl relative overflow-hidden group">
                            <CalendarCheck className="w-6 h-6 text-primary-blue group-hover:scale-110 transition-transform relative z-10" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black text-white tracking-tight mb-1">Staff <span className="text-primary-blue">Attendance</span></h2>
                            <p className="text-slate-400 text-xs font-semibold tracking-wide uppercase">Track daily presence & work hours</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 w-full lg:w-auto">
                        <div className="relative flex-1 lg:w-64">
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/50 transition-all cursor-pointer"
                            />
                        </div>
                        <button 
                            onClick={() => {
                                setEditingRecord(null);
                                setFormData({ staff_id: '', date: selectedDate, status: 'present', check_in: '09:00', check_out: '17:30' });
                                setIsModalOpen(true);
                            }}
                            className="flex items-center gap-3 px-6 py-4 bg-primary-blue text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-primary-blue/20"
                        >
                            <Plus className="w-4 h-4" />
                            Mark Attendance
                        </button>
                    </div>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
                {[
                    { label: 'Total Scanned', value: attendance.length, icon: User, color: 'text-slate-900', bg: 'bg-slate-50' },
                    { label: 'Present Today', value: attendance.filter(r => r.status === 'present').length, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'Reported Absent', value: attendance.filter(r => r.status === 'absent').length, icon: XCircle, color: 'text-red-500', bg: 'bg-red-50' },
                    { label: 'On Leave', value: attendance.filter(r => r.status === 'leave').length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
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

            {/* Search Input */}
            <div className="mb-8 relative max-w-xl">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                <input
                    type="text"
                    placeholder="Quick search staff name..."
                    className="w-full pl-12 pr-6 py-4 bg-white border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/10 transition-all font-medium text-slate-600 placeholder:text-slate-300 shadow-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Attendance Grid Display */}
            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-40">
                    <RefreshCw className="w-10 h-10 text-primary-blue animate-spin mb-4" />
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Synchronizing records...</p>
                </div>
            ) : filteredAttendance.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-20">
                    <AnimatePresence mode="popLayout">
                        {filteredAttendance.map(record => (
                            <AttendanceCard
                                key={record.id}
                                record={record}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </AnimatePresence>
                </div>
            ) : (
                <div className="text-center py-24 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-200">
                        <CalendarCheck className="w-8 h-8 opacity-20" />
                    </div>
                    <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Zero Activity</h3>
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-2">No attendance logged for {selectedDate}</p>
                </div>
            )}

            {/* Redesigned Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-md z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            className="bg-white rounded-[3rem] shadow-2xl w-full max-w-md overflow-hidden relative"
                        >
                            <div className="absolute top-0 right-0 w-48 h-48 bg-primary-blue/5 blur-[80px] rounded-full -mr-24 -mt-24" />
                            
                            <div className="p-10 relative z-10">
                                <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-50">
                                    <div className="flex items-center gap-3">
                                        <div className="w-6 h-0.5 bg-primary-blue rounded-full" />
                                        <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Log Presence</h3>
                                    </div>
                                    <button onClick={() => setIsModalOpen(false)} className="p-2 bg-slate-50 hover:bg-red-500 hover:text-white rounded-xl transition-all">
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
    
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Employee</label>
                                        <select
                                            value={formData.staff_id}
                                            onChange={(e) => setFormData({ ...formData, staff_id: e.target.value })}
                                            required
                                            className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/10 appearance-none transition-all font-medium text-slate-700"
                                        >
                                            <option value="">Select Member...</option>
                                            {staff.map(s => (
                                                <option key={s.id} value={s.id}>{s.name}</option>
                                            ))}
                                        </select>
                                    </div>
    
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Date</label>
                                            <input
                                                type="date"
                                                value={formData.date}
                                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-sm focus:outline-none"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Status</label>
                                            <select
                                                value={formData.status}
                                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-sm focus:outline-none appearance-none font-medium text-slate-700"
                                            >
                                                <option value="present">Present</option>
                                                <option value="absent">Absent</option>
                                                <option value="leave">Leave</option>
                                            </select>
                                        </div>
                                    </div>
    
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Checking In</label>
                                            <input
                                                type="time"
                                                value={formData.check_in}
                                                onChange={(e) => setFormData({ ...formData, check_in: e.target.value })}
                                                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-sm focus:outline-none"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Checking Out</label>
                                            <input
                                                type="time"
                                                value={formData.check_out}
                                                onChange={(e) => setFormData({ ...formData, check_out: e.target.value })}
                                                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-sm focus:outline-none"
                                            />
                                        </div>
                                    </div>
    
                                    <div className="flex gap-3 pt-6 border-t border-slate-50">
                                        <button
                                            type="button"
                                            onClick={() => setIsModalOpen(false)}
                                            className="flex-1 py-4 bg-slate-50 text-slate-500 font-bold text-xs uppercase tracking-widest rounded-2xl hover:bg-slate-100 transition-all"
                                        >
                                            Discard
                                        </button>
                                        <button
                                            type="submit"
                                            className="flex-1 py-4 bg-primary-blue text-white font-bold text-xs uppercase tracking-widest rounded-2xl hover:brightness-110 shadow-lg shadow-primary-blue/20 transition-all"
                                        >
                                            {editingRecord ? 'Sync Update' : 'Commit Entry'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </DashboardLayout>
    );
};
