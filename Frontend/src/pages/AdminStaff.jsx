import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { UserPlus, Plus, Search, Pencil, Trash2, X, ChevronDown } from 'lucide-react';
import api from '../utils/api';

const DESIGNATIONS = ["Master", "Tailor", "Helper", "General worker", "Team tailor"];

const EMPTY_FORM = { name: '', email: '', password: '', designation: 'Tailor', team_name: '', daily_wage: 500 };
const EMPTY_EDIT = { name: '', designation: '', team_name: '', daily_wage: 0, is_active: true };

const InputField = ({ label, ...props }) => (
    <div className="space-y-3">
        <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">{label}</label>
        <input className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all font-medium placeholder:text-slate-300 shadow-sm" {...props} />
    </div>
);

const Badge = ({ label }) => {
    const colors = {
        'Master': 'bg-purple-50 text-purple-600 border border-purple-100',
        'Tailor': 'bg-primary-blue/[0.03] text-primary-blue border border-primary-blue/10',
        'Helper': 'bg-emerald-50 text-emerald-600 border border-emerald-100',
        'General worker': 'bg-slate-50 text-slate-600 border border-slate-100',
        'Team tailor': 'bg-accent-red/[0.03] text-accent-red border border-accent-red/10',
    };
    return (
        <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider ${colors[label] || 'bg-gray-100 text-gray-600'}`}>
            {label}
        </span>
    );
};

export const AdminStaff = () => {
    const [staffList, setStaffList] = useState([]);
    const [search, setSearch] = useState('');
    const [showCreate, setShowCreate] = useState(false);
    const [editTarget, setEditTarget] = useState(null); // { id, ...data }
    const [deleteTarget, setDeleteTarget] = useState(null); // { id, name }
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
            showAlert('success', `${form.name} added to the team!`);
            setShowCreate(false);
            setForm(EMPTY_FORM);
            fetchStaff();
        } catch (err) {
            showAlert('error', err.response?.data?.detail || 'Failed to create staff');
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
            showAlert('success', `${editTarget.name} updated successfully!`);
            setEditTarget(null);
            fetchStaff();
        } catch (err) {
            showAlert('error', err.response?.data?.detail || 'Failed to update staff');
        } finally { setIsLoading(false); }
    };

    const handleDelete = async () => {
        try {
            await api.delete(`/staff/${deleteTarget.id}`);
            showAlert('success', `${deleteTarget.name} removed from the team.`);
            setDeleteTarget(null);
            fetchStaff();
        } catch (err) {
            showAlert('error', err.response?.data?.detail || 'Failed to delete staff');
        }
    };

    const filtered = staffList.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <DashboardLayout title="Staff Management">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-8">
                <div>
                    <h1 className="text-4xl font-black text-primary-blue font-heading mb-2 tracking-tighter">Workforce Roster</h1>
                    <p className="text-slate-500 font-medium">Manage employee accounts, role designations, and weekly wages.</p>
                </div>
                <button onClick={() => { setShowCreate(!showCreate); setEditTarget(null); }}
                    className="px-8 py-4 bg-primary-blue text-white font-black uppercase text-xs tracking-widest rounded-2xl flex items-center gap-3 hover:bg-accent-red transition-all shadow-xl shadow-primary-blue/20">
                    {showCreate ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    {showCreate ? 'Cancel' : 'Add New Staff'}
                </button>
            </div>

            {/* Alert */}
            {alert.msg && (
                <div className={`mb-6 p-4 rounded-xl font-bold text-sm flex items-center justify-between ${alert.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                    <span>{alert.msg}</span>
                    <button onClick={() => setAlert({ type: '', msg: '' })}><X className="w-4 h-4" /></button>
                </div>
            )}

            {/* Create Form */}
            {showCreate && (
                <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/20 mb-10 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary-blue/5 rounded-full -mr-16 -mt-16" />
                    <h3 className="font-black text-primary-blue font-heading mb-10 text-xl flex items-center gap-4 tracking-tight uppercase">
                        <UserPlus className="w-7 h-7 text-accent-red" /> Register New Employee
                    </h3>
                    <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <InputField label="Full Name" type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="John Doe" />
                        <InputField label="Email Address" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="john@company.com" />
                        <InputField label="Password" type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
                        <div className="space-y-3">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Designation</label>
                            <select className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary-blue/5 transition-all outline-none font-black text-primary-blue uppercase text-[10px] tracking-widest shadow-sm" value={form.designation} onChange={e => setForm({ ...form, designation: e.target.value })}>
                                {DESIGNATIONS.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>
                        <InputField label="Team Name (optional)" type="text" value={form.team_name} onChange={e => setForm({ ...form, team_name: e.target.value })} placeholder="e.g. Team Alpha" />
                        <InputField label="Daily Wage (₹)" type="number" required value={form.daily_wage} onChange={e => setForm({ ...form, daily_wage: parseFloat(e.target.value) })} placeholder="500" />
                        <div className="md:col-span-2 pt-4">
                            <button disabled={isLoading} type="submit" className="px-12 py-5 bg-primary-blue text-white font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-accent-red hover:-translate-y-1 transition-all shadow-xl shadow-primary-blue/20 disabled:opacity-50">
                                {isLoading ? 'Processing...' : 'Create Staff Member'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Staff Table */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <h3 className="font-black text-primary-blue font-heading text-lg tracking-tight uppercase">
                        Active Roster <span className="ml-3 text-xs text-slate-300 font-black tracking-widest">({staffList.length} members)</span>
                    </h3>
                    <div className="relative w-full md:w-auto group">
                        <Search className="w-5 h-5 text-slate-300 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-accent-red transition-colors" />
                        <input value={search} onChange={e => setSearch(e.target.value)}
                            type="text" placeholder="Search by name or email..."
                            className="pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-primary-blue/5 transition-all w-full md:w-80 font-medium placeholder:text-slate-300" />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-8 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Employee</th>
                                <th className="px-8 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Designation</th>
                                <th className="px-8 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Team</th>
                                <th className="px-8 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Daily Wage</th>
                                <th className="px-8 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                <th className="px-8 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filtered.map((member) => (
                                <tr key={member.id} className="hover:bg-gray-50/60 transition-colors">
                                    <td className="px-8 py-6">
                                        <p className="font-black text-primary-blue tracking-tight">{member.name}</p>
                                        <p className="text-xs text-slate-400 font-medium">{member.email}</p>
                                    </td>
                                    <td className="px-8 py-5">
                                        <Badge label={member.employee_profile?.designation} />
                                    </td>
                                    <td className="px-8 py-5 text-sm font-medium text-gray-600">
                                        {member.employee_profile?.team_name || <span className="text-gray-300">—</span>}
                                    </td>
                                    <td className="px-8 py-5 text-sm font-bold text-green-600">
                                        ₹{member.employee_profile?.daily_wage}/day
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${member.is_active !== false ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                            {member.is_active !== false ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <button onClick={() => openEdit(member)}
                                                className="p-3 bg-slate-50 text-primary-blue border border-slate-100 rounded-xl hover:bg-primary-blue hover:text-white transition-all shadow-sm" title="Edit">
                                                <Pencil className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => setDeleteTarget({ id: member.id, name: member.name })}
                                                className="p-3 bg-red-50 text-red-500 border border-red-100 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm" title="Delete">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filtered.length === 0 && (
                                <tr><td colSpan="6" className="px-8 py-12 text-center text-gray-400 font-medium">
                                    {search ? 'No staff match your search.' : 'No staff members yet. Add one above.'}
                                </td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Edit Modal */}
            {editTarget && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg p-8 relative">
                        <button onClick={() => setEditTarget(null)} className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-xl">
                            <X className="w-5 h-5 text-gray-400" />
                        </button>
                        <h3 className="font-black text-primary-blue font-heading text-2xl mb-1 tracking-tight">Edit Staff Member</h3>
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-8">{editTarget.email}</p>
                        <form onSubmit={handleUpdate} className="space-y-4">
                            <InputField label="Full Name" type="text" value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} />
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Designation</label>
                                <select className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-primary-blue/20 outline-none font-medium"
                                    value={editForm.designation} onChange={e => setEditForm({ ...editForm, designation: e.target.value })}>
                                    {DESIGNATIONS.map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                            </div>
                            <InputField label="Team Name" type="text" value={editForm.team_name} onChange={e => setEditForm({ ...editForm, team_name: e.target.value })} placeholder="e.g. Team Alpha" />
                            <InputField label="Daily Wage (₹)" type="number" value={editForm.daily_wage} onChange={e => setEditForm({ ...editForm, daily_wage: parseFloat(e.target.value) })} />
                            <div className="space-y-3">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Status</label>
                                <select className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary-blue/5 outline-none font-black text-primary-blue uppercase text-[10px] tracking-widest shadow-sm"
                                    value={editForm.is_active ? 'true' : 'false'} onChange={e => setEditForm({ ...editForm, is_active: e.target.value === 'true' })}>
                                    <option value="true">🟢 Active (On Duty)</option>
                                    <option value="false">🔴 Inactive (Suspended)</option>
                                </select>
                            </div>
                            <div className="flex gap-4 pt-6">
                                <button type="button" onClick={() => setEditTarget(null)} className="flex-1 py-5 bg-slate-50 border border-slate-100 font-black uppercase text-[10px] tracking-widest rounded-2xl text-slate-500 hover:bg-slate-100 transition-all">Cancel</button>
                                <button type="submit" disabled={isLoading} className="flex-1 py-5 bg-primary-blue text-white font-black uppercase text-[10px] tracking-[0.2em] rounded-2xl hover:bg-accent-red transition-all shadow-xl shadow-primary-blue/20 disabled:opacity-50">
                                    {isLoading ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteTarget && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-sm p-8 text-center">
                        <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <Trash2 className="w-8 h-8 text-red-500" />
                        </div>
                        <h3 className="font-bold text-primary-blue font-heading text-xl mb-2">Remove Staff Member?</h3>
                        <p className="text-gray-500 text-sm mb-6">
                            This will permanently delete <strong>{deleteTarget.name}</strong> along with all their attendance and transaction records. This cannot be undone.
                        </p>
                        <div className="flex gap-3">
                            <button onClick={() => setDeleteTarget(null)} className="flex-1 py-4 bg-gray-50 border border-gray-100 font-bold rounded-2xl text-gray-600 hover:bg-gray-100 transition-all">Cancel</button>
                            <button onClick={handleDelete} className="flex-1 py-4 bg-red-500 text-white font-bold rounded-2xl hover:bg-red-600 transition-all shadow-lg">Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
};
