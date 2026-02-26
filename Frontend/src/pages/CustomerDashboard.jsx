import React from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { Package, Clock, ShieldCheck, MapPin } from 'lucide-react';

const StatCard = ({ label, value, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${color}`}>
                <Icon className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-coffee-dark font-heading">{value}</span>
        </div>
        <p className="text-gray-500 text-sm font-medium">{label}</p>
    </div>
);

export const CustomerDashboard = () => {
    return (
        <DashboardLayout title="Customer Portal">
            <div className="mb-10">
                <h1 className="text-3xl font-bold text-coffee-dark font-heading mb-2">My Overview</h1>
                <p className="text-gray-500">Track your bulk orders and technical enquiries.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <StatCard label="Active Orders" value="03" icon={Package} color="bg-blue-500" />
                <StatCard label="Pending Enquiries" value="12" icon={Clock} color="bg-orange-400" />
                <StatCard label="Completed Batches" value="45" icon={ShieldCheck} color="bg-green-500" />
                <StatCard label="In Transit" value="01" icon={MapPin} color="bg-sky-blue-dark" />
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Recent Orders */}
                <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                        <h3 className="font-bold text-coffee-dark font-heading">Recent Bulk Orders</h3>
                        <button className="text-xs font-bold text-sky-blue-dark uppercase hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Order ID</th>
                                    <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Product</th>
                                    <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Quantity</th>
                                    <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {[
                                    { id: '#FS-8812', item: 'Polo T-Shirts', qty: '500 Pcs', status: 'Processing', statusColor: 'text-blue-500 bg-blue-50' },
                                    { id: '#FS-8790', item: 'School Uniforms', qty: '1200 Sets', status: 'Shipped', statusColor: 'text-green-500 bg-green-50' },
                                    { id: '#FS-8744', item: 'Trackpants', qty: '300 Pcs', status: 'In QC', statusColor: 'text-orange-500 bg-orange-50' },
                                ].map((row, i) => (
                                    <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-bold text-coffee-dark">{row.id}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{row.item}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{row.qty}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${row.statusColor}`}>
                                                {row.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Support Card */}
                <div className="bg-coffee-dark rounded-3xl p-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-sky-blue/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                    <h3 className="text-xl font-bold font-heading mb-4 relative z-10">Need a Sample?</h3>
                    <p className="text-gray-400 text-sm mb-8 leading-relaxed relative z-10">
                        You can request up to 3 physical swatches per month for your upcoming institutional projects.
                    </p>
                    <button className="w-full py-4 bg-sky-blue text-coffee-dark font-bold rounded-xl hover:bg-white transition-all">
                        Request Swatches
                    </button>
                </div>
            </div>
        </DashboardLayout>
    );
};
