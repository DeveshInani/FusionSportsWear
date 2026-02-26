import React from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { CalendarCheck, PlaneTakeoff, Wallet, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const ActivityItem = ({ title, time, status, icon: Icon }) => (
    <div className="flex items-center gap-4 py-4 border-b border-gray-50 last:border-0">
        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
            <Icon className="w-5 h-5 text-gray-400" />
        </div>
        <div className="flex-grow">
            <h4 className="text-sm font-bold text-coffee-dark">{title}</h4>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{time}</p>
        </div>
        <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${status === 'Present' ? 'text-green-600 bg-green-50' : 'text-orange-600 bg-orange-50'
            }`}>
            {status}
        </span>
    </div>
);

export const StaffDashboard = () => {
    return (
        <DashboardLayout title="Employee Portal">
            <div className="mb-10 lg:flex items-center justify-between gap-8">
                <div>
                    <h1 className="text-3xl font-bold text-coffee-dark font-heading mb-2">My Workspace</h1>
                    <p className="text-gray-500">Log your attendance and manage your administrative tasks.</p>
                </div>
                <div className="mt-6 lg:mt-0 flex gap-4">
                    <button className="px-10 py-4 bg-sky-blue-dark text-white font-bold rounded-2xl shadow-xl hover:-translate-y-1 transition-all flex items-center gap-3">
                        <CalendarCheck className="w-5 h-5" /> Mark Present
                    </button>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-10">
                {/* Attendance Summary */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold font-heading text-coffee-dark mb-6 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-sky-blue-dark" /> Attendance Stats
                    </h3>
                    <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-2xl flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-500">Days Present (This Month)</span>
                            <span className="text-xl font-bold text-coffee-dark">18 / 22</span>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-2xl flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-500">Overtime Hours</span>
                            <span className="text-xl font-bold text-sky-blue-dark">12.5 hrs</span>
                        </div>
                    </div>
                </div>

                {/* Leave Requests */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold font-heading text-coffee-dark mb-2 flex items-center gap-2">
                        <PlaneTakeoff className="w-5 h-5 text-orange-400" /> Leave Balance
                    </h3>
                    <p className="text-xs text-gray-400 mb-6 font-bold uppercase tracking-widest">Yearly Cycle 2026</p>
                    <div className="flex justify-between items-end mb-8">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-coffee-dark">12</p>
                            <p className="text-[10px] font-bold text-gray-400 tracking-widest">PAID</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-coffee-dark">04</p>
                            <p className="text-[10px] font-bold text-gray-400 tracking-widest">SICK</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-coffee-dark">02</p>
                            <p className="text-[10px] font-bold text-gray-400 tracking-widest">CASUAL</p>
                        </div>
                    </div>
                    <button className="w-full py-3 border-2 border-dashed border-gray-200 text-gray-400 text-xs font-bold rounded-xl hover:border-coffee hover:text-coffee transition-all">
                        Apply for Leave
                    </button>
                </div>

                {/* Payroll Brief */}
                <div className="bg-coffee-dark p-8 rounded-3xl text-white">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                        <Wallet className="w-6 h-6 text-sky-blue" />
                    </div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Estimated Net Pay (Feb)</p>
                    <h3 className="text-3xl font-bold font-heading mb-4">₹ 42,500.00</h3>
                    <div className="flex items-center gap-2 text-green-400 text-xs font-bold mb-8">
                        <CheckCircle className="w-4 h-4" /> Ready for processing on 1st March
                    </div>
                    <button className="text-sky-blue text-xs font-bold uppercase tracking-widest hover:underline flex items-center gap-2">
                        View All Pay Slips <AlertCircle className="w-3 h-3" />
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
                <h3 className="font-bold text-coffee-dark font-heading mb-6">Recent Logged Activity</h3>
                <div className="space-y-2">
                    <ActivityItem title="Attendance: Morning Check-in" time="25 Feb 2026 | 09:02 AM" status="Present" icon={Clock} />
                    <ActivityItem title="Attendance: Morning Check-in" time="24 Feb 2026 | 09:12 AM" status="Present" icon={Clock} />
                    <ActivityItem title="Attendance: Morning Check-in" time="23 Feb 2026 | 08:55 AM" status="Present" icon={Clock} />
                    <ActivityItem title="Sick Leave Logged" time="20 Feb 2026 | Full Day" status="On-Leave" icon={AlertCircle} />
                </div>
            </div>
        </DashboardLayout>
    );
};
