import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { CalendarCheck, Wallet, CheckCircle, Clock, User, XCircle, Sun } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import api from '../utils/api';

const StatCard = ({ label, value, icon: Icon, color, subValue }) => (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform">
            <Icon className="w-16 h-16 text-coffee-dark" />
        </div>
        <div className="flex items-start gap-4 mb-4 relative z-10">
            <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center`}>
                <Icon className="w-6 h-6 text-white" />
            </div>
            <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-tight">{label}</p>
                <h3 className="text-2xl font-bold font-heading text-coffee-dark mt-1">{value}</h3>
            </div>
        </div>
        {subValue && (
            <div className="pt-4 border-t border-gray-50 flex items-center justify-between relative z-10">
                <span className="text-xs font-bold text-gray-500">This Month</span>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">{subValue}</span>
            </div>
        )}
    </div>
);

export const StaffDashboard = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [finance, setFinance] = useState(null);
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [markingAtt, setMarkingAtt] = useState(false);
    const [attStatus, setAttStatus] = useState('');
    const [attError, setAttError] = useState('');

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        setLoading(true);
        try {
            const [profileRes, finRes, attRes] = await Promise.all([
                api.get('/staff/profile/me'),
                api.get('/staff/finance/me'),
                api.get('/staff/attendance/me')
            ]);
            setProfile(profileRes.data);
            setFinance(finRes.data);
            setAttendance(attRes.data);

            // Check if marked today
            const todayStr = new Date().toISOString().split('T')[0];
            const todayAtt = attRes.data.find(a => a.date === todayStr);
            if (todayAtt) setAttStatus(todayAtt.status);
            else setAttStatus('');
        } catch (err) {
            console.error("Failed to load staff data", err);
        } finally {
            setLoading(false);
        }
    };

    const markAttendance = async (status) => {
        setMarkingAtt(true);
        setAttError('');
        try {
            await api.post('/staff/attendance', { status });
            setAttStatus(status);
            fetchDashboardData();
        } catch (err) {
            setAttError(err.response?.data?.detail || 'Failed to mark attendance. Try again.');
        } finally {
            setMarkingAtt(false);
        }
    };

    if (loading) {
        return (
            <DashboardLayout title="Employee Portal">
                <div className="flex flex-col justify-center items-center py-40 gap-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-blue-dark"></div>
                    <p className="text-gray-400 font-medium">Loading your dashboard...</p>
                </div>
            </DashboardLayout>
        );
    }

    const daysPresent = attendance.filter(a => a.status === 'Present').length;
    const daysHalf = attendance.filter(a => a.status === 'Half-Day').length;
    const daysHoliday = attendance.filter(a => a.status === 'Holiday').length;
    const totalDays = attendance.length;

    return (
        <DashboardLayout title="Employee Portal">
            {/* Header */}
            <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-sky-blue-light rounded-2xl flex items-center justify-center">
                        <User className="w-8 h-8 text-coffee-dark" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-coffee-dark font-heading">{user?.name}</h1>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                            <span className="px-3 py-1 bg-coffee-dark text-white rounded-lg text-xs font-bold uppercase tracking-wider">
                                {profile?.designation || 'Staff Member'}
                            </span>
                            {profile?.team_name && (
                                <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-semibold">
                                    {profile.team_name}
                                </span>
                            )}
                            <span className="text-xs text-gray-400 font-medium">{user?.email}</span>
                        </div>
                    </div>
                </div>

                {/* Attendance Clock-In Block */}
                <div className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-2 min-w-[260px]">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 pt-1">Today's Attendance</p>
                    {attError && <p className="text-xs text-red-500 px-2 font-medium">{attError}</p>}
                    {attStatus ? (
                        <div className={`px-6 py-3 flex items-center justify-center gap-2 font-bold rounded-xl text-sm ${
                            attStatus === 'Present' ? 'text-green-600 bg-green-50' :
                            attStatus === 'Half-Day' ? 'text-amber-600 bg-amber-50' :
                            'text-blue-600 bg-blue-50'
                        }`}>
                            <CheckCircle className="w-5 h-5" /> Marked as {attStatus}
                        </div>
                    ) : (
                        <div className="flex gap-2">
                            <button
                                onClick={() => markAttendance('Present')}
                                disabled={markingAtt}
                                className="flex-1 py-3 bg-coffee text-white font-bold rounded-xl hover:bg-coffee-dark transition-all disabled:opacity-50 text-sm flex items-center justify-center gap-2"
                            >
                                <CheckCircle className="w-4 h-4" /> Present
                            </button>
                            <button
                                onClick={() => markAttendance('Half-Day')}
                                disabled={markingAtt}
                                className="flex-1 py-3 bg-amber-500 text-white font-bold rounded-xl hover:bg-amber-600 transition-all disabled:opacity-50 text-sm flex items-center justify-center gap-2"
                            >
                                <Sun className="w-4 h-4" /> Half Day
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                <StatCard
                    label="Net Payable"
                    value={`₹${(finance?.net_payable_month || 0).toFixed(0)}`}
                    icon={Wallet}
                    color="bg-green-500"
                    subValue={`Earned ₹${(finance?.total_earned_month || 0).toFixed(0)}`}
                />
                <StatCard
                    label="Advances Taken"
                    value={`₹${(finance?.total_advanced_month || 0).toFixed(0)}`}
                    icon={Clock}
                    color="bg-amber-500"
                />
                <StatCard
                    label="Days Present"
                    value={`${daysPresent}`}
                    icon={CalendarCheck}
                    color="bg-sky-blue-dark"
                    subValue={`${daysHalf} Half-day${daysHalf !== 1 ? 's' : ''}`}
                />
                <StatCard
                    label="Holidays"
                    value={`${daysHoliday}`}
                    icon={XCircle}
                    color="bg-purple-500"
                    subValue={`${totalDays} total recorded`}
                />
            </div>

            {/* Tables */}
            <div className="grid lg:grid-cols-2 gap-8">
                {/* Attendance Log */}
                <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-8 border-b border-gray-50">
                        <h3 className="font-bold text-coffee-dark font-heading">Attendance Log (This Month)</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-8 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Date</th>
                                    <th className="px-8 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {attendance.slice(0, 10).map((log) => (
                                    <tr key={log.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-8 py-4 text-sm font-bold text-coffee-dark">
                                            {new Date(log.date + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
                                        </td>
                                        <td className="px-8 py-4">
                                            <span className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                                                log.status === 'Present' ? 'text-green-600 bg-green-50' :
                                                log.status === 'Half-Day' ? 'text-amber-600 bg-amber-50' :
                                                log.status === 'Holiday' ? 'text-purple-600 bg-purple-50' :
                                                'text-red-600 bg-red-50'
                                            }`}>
                                                {log.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {attendance.length === 0 && (
                                    <tr><td colSpan="2" className="px-8 py-10 text-center text-gray-400 font-medium">No records found. Start marking attendance!</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Salary Transactions */}
                <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-8 border-b border-gray-50">
                        <h3 className="font-bold text-coffee-dark font-heading">Salary & Transactions</h3>
                    </div>
                    <div className="p-6 space-y-4">
                        {/* Wage Info */}
                        <div className="p-4 bg-sky-blue-light rounded-2xl flex items-center justify-between">
                            <div>
                                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Daily Wage</p>
                                <p className="text-xl font-bold font-heading text-coffee-dark">₹{profile?.daily_wage || 0}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Days Worked</p>
                                <p className="text-xl font-bold font-heading text-coffee-dark">{daysPresent + daysHalf * 0.5}</p>
                            </div>
                        </div>

                        {/* Transactions */}
                        {finance?.recent_transactions?.length > 0 ? (
                            finance.recent_transactions.slice(0, 5).map(trx => (
                                <div key={trx.id} className="flex justify-between items-center p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors">
                                    <div className="flex gap-4 items-center">
                                        <div className={`w-10 h-10 flex items-center justify-center rounded-xl ${
                                            trx.transaction_type.toLowerCase() === 'advance' ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'
                                        }`}>
                                            <Wallet className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-coffee-dark text-sm">
                                                {trx.transaction_type === 'Credit' ? 'Salary Credit' : 'Cash Advance'}
                                            </p>
                                            <p className="text-xs text-gray-500">{new Date(trx.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                        </div>
                                    </div>
                                    <div className={`font-bold font-heading ${trx.transaction_type.toLowerCase() === 'advance' ? 'text-amber-600' : 'text-green-600'}`}>
                                        {trx.transaction_type.toLowerCase() === 'advance' ? '-' : '+'}₹{trx.amount}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-10">
                                <Wallet className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                                <p className="text-gray-400 font-medium text-sm">No transactions recorded yet.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};
