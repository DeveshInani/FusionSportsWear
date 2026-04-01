import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { 
    UserPlus, Plus, Search, Pencil, Trash2, 
    X, ChevronDown, UserCheck, ShieldAlert,
    Activity, Cpu, Zap, ArrowUpRight, Target
} from 'lucide-react';
import api from '@/services/api';
import { cn } from '@/utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

const DESIGNATIONS = ["Master", "Tailor", "Helper", "General worker", "Team tailor"];

const EMPTY_FORM = { name: '', email: '', password: '', designation: 'Tailor', team_name: '', daily_wage: 500 };
const EMPTY_EDIT = { name: '', designation: '', team_name: '', daily_wage: 0, is_active: true };

const InputField = ({ label, icon: Icon, ...props }) => (
    <div className="space-y-2">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">{label}</label>
        <div className="relative group">
            {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary-blue transition-colors" />}
            <input 
                className={cn(
                    "w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/10 focus:border-primary-blue transition-all placeholder:text-slate-300",
                    Icon ? "pl-11" : "px-5"
                )} 
                {...props} 
            />
        </div>
    </div>
);

const Badge = ({ label }) => {
    const colors = {
        'Master': 'text-purple-600 bg-purple-50 border-purple-100',
        'Tailor': 'text-primary-blue bg-primary-blue/5 border-primary-blue/10',
        'Helper': 'text-emerald-600 bg-emerald-50 border-emerald-100',
        'General worker': 'text-slate-600 bg-slate-50 border-slate-200',
        'Team tailor': 'text-accent-red bg-accent-red/5 border-accent-red/10',
    };
    return (
        <span className={cn(
            "px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border",
            colors[label] || 'bg-gray-100 text-gray-400'
        )}>
            {label || 'Staff'}
        </span>
    );
};

export const AdminStaff = () => {
    const [staffList, setStaffList] = useState([]);
    const [search, setSearch] = useState('');
    const [showCreate, setShowCreate] = useState(false);
    const [editTarget, setEditTarget] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [form, setForm] = useState(EMPTY_FORM);
    const [editForm, setEditForm] = useState(EMPTY_EDIT);
    const [isLoading, setIsLoading] = useState(false);
    const [alert, setAlert] = useState({ type: '', msg: '' });

    useEffect(() => { fetchStaff(); }, []);

    const showAlert = (type, msg) => {
        setAlert({ type, msg });
        setTimeout(() => setAlert({ type: '', msg: '' }), 4000);
    };

    const fetchStaff = async () => {
        try {
            const res = await api.get('/staff/');
            setStaffList(res.data);
        } catch { /* silent */ }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await api.post('/staff/', form);
            showAlert('success', `${form.name} Added Successfully`);
            setShowCreate(false);
            setForm(EMPTY_FORM);
            fetchStaff();
        } catch (err) {
            showAlert('error', err.response?.data?.detail || 'Addition Failed');
        } finally { setIsLoading(false); }
    };

    const openEdit = (member) => {
        setEditTarget(member);
        setEditForm({
            name: member.name,
            designation: member.employee_profile?.designation || '',
            team_name: member.employee_profile?.team_name || '',
            daily_wage: member.employee_profile?.daily_wage || 0,
            is_active: member.is_active !== false,
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await api.put(`/staff/${editTarget.id}`, editForm);
            showAlert('success', `Staff Member Updated`);
            setEditTarget(null);
            fetchStaff();
        } catch (err) {
            showAlert('error', err.response?.data?.detail || 'Update Failed');
        } finally { setIsLoading(false); }
    };

    const handleDelete = async () => {
        try {
            await api.delete(`/staff/${deleteTarget.id}`);
            showAlert('success', `Staff Deleted: ${deleteTarget.name}`);
            setDeleteTarget(null);
            fetchStaff();
        } catch (err) {
            showAlert('error', err.response?.data?.detail || 'Deletion Failed');
        }
    };

    const filtered = staffList.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <DashboardLayout title="Staff Directory">
            {/* Header Section */}
            <div className="mb-10 px-8 py-10 bg-slate-950 rounded-[2.5rem] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary-blue/10 rounded-full blur-[120px] -mr-48 -mt-48 transition-transform group-hover:scale-110 duration-700" />
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-2xl relative overflow-hidden group">
                            <UserPlus className="w-6 h-6 text-primary-blue group-hover:scale-110 transition-transform relative z-10" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black text-white tracking-tight mb-1">Staff <span className="text-primary-blue">Management</span></h2>
                            <p className="text-slate-400 text-xs font-semibold tracking-wide uppercase">Manage employee records & roles</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 w-full lg:w-auto">
                        <div className="relative flex-1 lg:w-80">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search by name or email..."
                                className="w-full pl-12 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/50 transition-all placeholder:text-slate-500"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <button 
                            onClick={() => { setShowCreate(!showCreate); setEditTarget(null); }}
                            className={cn(
                                "flex items-center gap-3 px-6 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all shadow-lg",
                                showCreate 
                                    ? "bg-white/10 text-white border border-white/10 hover:bg-white/20" 
                                    : "bg-primary-blue text-white hover:brightness-110 shadow-primary-blue/20"
                            )}
                        >
                            {showCreate ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                            {showCreate ? 'Cancel' : 'Add Member'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
                {[
                    { label: 'Total Employees', value: staffList.length, icon: UserCheck, color: 'text-slate-900', bg: 'bg-slate-50' },
                    { label: 'Active Tasks', value: staffList.filter(s => s.is_active !== false).length, icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'System Perf.', value: '98.2%', icon: Cpu, color: 'text-primary-blue', bg: 'bg-primary-blue/5' },
                    { label: 'Security Alerts', value: '0', icon: ShieldAlert, color: 'text-slate-400', bg: 'bg-slate-50' },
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

            <div className="mb-10 p-5 rounded-[1.5rem] border border-dashed border-primary-blue/30 bg-primary-blue/10 text-primary-blue text-[10px] font-black uppercase tracking-[0.2em]">
                Tip: Use the 'Add New Staff' button to fill details & save. Required fields: Name, Email, Password, Designation, Team, Wage.
            </div>

            {/* Alerts */}
            <AnimatePresence>
                {alert.msg && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={cn(
                            "mb-8 p-4 rounded-2xl flex items-center justify-between border shadow-sm",
                            alert.type === 'success' 
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                                : 'bg-red-50 text-red-700 border-red-100'
                        )}
                    >
                        <div className="flex items-center gap-3">
                            <div className={cn("w-2 h-2 rounded-full animate-pulse", alert.type === 'success' ? 'bg-emerald-500' : 'bg-red-500')} />
                            <span className="text-xs font-bold uppercase tracking-wider">{alert.msg}</span>
                        </div>
                        <button onClick={() => setAlert({ type: '', msg: '' })} className="hover:opacity-70 transition-opacity">
                            <X className="w-4 h-4" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Registration Console */}
            <AnimatePresence>
                {showCreate && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl mb-10 overflow-hidden relative"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-blue/5 blur-[100px] rounded-full -mr-32 -mt-32" />
                        <div className="p-10 relative z-10">
                            <div className="flex items-center gap-3 mb-8">
                                <span className="w-6 h-0.5 bg-primary-blue rounded-full" />
                                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Onboard New Member</h3>
                            </div>
                            
                            <form onSubmit={handleCreate} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    <InputField label="Full Name" type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="John Doe" />
                                    <InputField label="Email Address" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="john@fusionsportswear.com" />
                                    <InputField label="Secure Password" type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
                                    
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Designation</label>
                                        <div className="relative">
                                            <select 
                                                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/10 focus:border-primary-blue transition-all appearance-none cursor-pointer" 
                                                value={form.designation} 
                                                onChange={e => setForm({ ...form, designation: e.target.value })}
                                            >
                                                {DESIGNATIONS.map(d => <option key={d} value={d}>{d}</option>)}
                                            </select>
                                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                                        </div>
                                    </div>

                                    <InputField label="Team / Department" type="text" value={form.team_name} onChange={e => setForm({ ...form, team_name: e.target.value })} placeholder="Production A" />
                                    <InputField label="Daily Wage (₹)" type="number" required value={form.daily_wage} onChange={e => setForm({ ...form, daily_wage: parseFloat(e.target.value) })} placeholder="500" />
                                </div>
                                
                                <div className="flex justify-end pt-4 border-t border-slate-50">
                                    <button 
                                        disabled={isLoading} 
                                        type="submit" 
                                        className="px-10 py-4 bg-slate-900 text-white font-bold text-xs uppercase tracking-widest rounded-2xl hover:bg-primary-blue transition-all shadow-xl shadow-slate-900/10 disabled:opacity-50 flex items-center gap-3"
                                    >
                                        {isLoading ? 'Processing...' : 'Complete Onboarding'}
                                        <ArrowUpRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Employee</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Role</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Department</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Remuneration</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="py-24 text-center">
                                        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-200">
                                            <Target className="w-8 h-8 opacity-20" />
                                        </div>
                                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">No Matching Records</h4>
                                        <p className="text-slate-300 text-[10px] font-medium max-w-[180px] mx-auto leading-relaxed">Try adjusting your search criteria or add a new staff member.</p>
                                    </td>
                                </tr>
                            ) : filtered.map((member) => (
                                <tr key={member.id} className="group hover:bg-slate-50/50 transition-all cursor-default">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-11 h-11 bg-slate-900 rounded-xl flex items-center justify-center text-white text-sm font-black group-hover:bg-primary-blue transition-colors relative overflow-hidden">
                                                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent" />
                                                <span className="relative z-10">{member.name?.[0] || 'S'}</span>
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <p className="text-xs font-bold text-slate-900 uppercase tracking-tight">{member.name}</p>
                                                    <div className={cn("w-1.5 h-1.5 rounded-full", member.is_active !== false ? "bg-emerald-500" : "bg-slate-300")} />
                                                </div>
                                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{member.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <Badge label={member.employee_profile?.designation} />
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                                            {member.employee_profile?.team_name || 'Unassigned'}
                                        </p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-xs font-black text-slate-900">₹{member.employee_profile?.daily_wage || 0}</span>
                                            <span className="text-[9px] font-bold text-slate-400 uppercase">/ day</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button 
                                                onClick={() => openEdit(member)}
                                                className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 hover:bg-primary-blue hover:text-white transition-all shadow-sm"
                                            >
                                                <Pencil className="w-4 h-4" />
                                            </button>
                                            <button 
                                                onClick={() => setDeleteTarget({ id: member.id, name: member.name })}
                                                className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <AnimatePresence>
                {editTarget && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-slate-950/40 backdrop-blur-md z-[100] flex items-center justify-center p-6"
                    >
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            className="bg-white rounded-[3rem] shadow-2xl w-full max-w-2xl overflow-hidden relative"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-blue/5 blur-[100px] rounded-full -mr-32 -mt-32" />
                            
                            <div className="p-12 relative z-10">
                                <div className="flex items-center justify-between mb-10 border-b border-slate-50 pb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-6 h-0.5 bg-primary-blue rounded-full" />
                                        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Modify Profile</h3>
                                    </div>
                                    <button onClick={() => setEditTarget(null)} className="p-2.5 bg-slate-50 hover:bg-red-500 hover:text-white rounded-xl transition-all">
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                                
                                <form onSubmit={handleUpdate} className="space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <InputField label="Full Name" type="text" value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} />
                                        
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Role</label>
                                            <div className="relative">
                                                <select 
                                                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/10 focus:border-primary-blue transition-all appearance-none cursor-pointer"
                                                    value={editForm.designation} 
                                                    onChange={e => setEditForm({ ...editForm, designation: e.target.value })}
                                                >
                                                    {DESIGNATIONS.map(d => <option key={d} value={d}>{d}</option>)}
                                                </select>
                                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                                            </div>
                                        </div>

                                        <InputField label="Department" type="text" value={editForm.team_name} onChange={e => setEditForm({ ...editForm, team_name: e.target.value })} />
                                        <InputField label="Daily Rate (₹)" type="number" value={editForm.daily_wage} onChange={e => setEditForm({ ...editForm, daily_wage: parseFloat(e.target.value) })} />
                                        
                                        <div className="md:col-span-2 space-y-2">
                                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Employment Status</label>
                                            <div className="relative">
                                                <select 
                                                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/10 focus:border-primary-blue transition-all appearance-none cursor-pointer"
                                                    value={editForm.is_active ? 'true' : 'false'} 
                                                    onChange={e => setEditForm({ ...editForm, is_active: e.target.value === 'true' })}
                                                >
                                                    <option value="true">Active Employment</option>
                                                    <option value="false">Suspended / Inactive</option>
                                                </select>
                                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="flex gap-4 pt-6 border-t border-slate-50">
                                        <button 
                                            type="button" 
                                            onClick={() => setEditTarget(null)} 
                                            className="flex-1 py-4 bg-slate-50 text-slate-500 font-bold text-xs uppercase tracking-widest rounded-2xl hover:bg-slate-100 transition-all"
                                        >
                                            Dismiss
                                        </button>
                                        <button 
                                            type="submit" 
                                            disabled={isLoading} 
                                            className="flex-1 py-4 bg-primary-blue text-white font-bold text-xs uppercase tracking-widest rounded-2xl hover:brightness-110 shadow-lg shadow-primary-blue/20 transition-all disabled:opacity-50"
                                        >
                                            {isLoading ? 'Updating...' : 'Sync Changes'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Delete Confirmation Modal */}
            <AnimatePresence>
                {deleteTarget && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-slate-950/40 backdrop-blur-md z-[100] flex items-center justify-center p-6"
                    >
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-sm p-10 text-center relative overflow-hidden"
                        >
                            <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-red-500">
                                <ShieldAlert className="w-8 h-8 opacity-40 animate-pulse" />
                            </div>
                            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-2">Confirm Delete</h3>
                            <p className="text-slate-400 text-xs font-medium mb-8 leading-relaxed">
                                Are you sure you want to remove <strong className="text-slate-900">{deleteTarget.name}</strong>? This record will be permanently archived.
                            </p>
                            <div className="flex gap-3">
                                <button onClick={() => setDeleteTarget(null)} className="flex-1 py-4 bg-slate-50 text-slate-500 font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-slate-100 transition-all">Abort</button>
                                <button onClick={handleDelete} className="flex-1 py-4 bg-red-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-red-600 shadow-lg shadow-red-500/20 transition-all">Confirm</button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </DashboardLayout>
    );
};
