import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import {
    LayoutDashboard,
    Package,
    Clock,
    CreditCard,
    MapPin,
    Users,
    BarChart3,
    CalendarCheck,
    PlaneTakeoff,
    Wallet
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../utils/cn';

const SidebarItem = ({ icon: Icon, label, path, active }) => (
    <Link
        to={path}
        className={cn(
            "flex items-center gap-3 px-6 py-3 rounded-xl transition-all font-medium",
            active
                ? "bg-sky-blue-dark text-white shadow-lg shadow-sky-blue/30"
                : "text-gray-500 hover:bg-sky-blue-light hover:text-coffee-dark"
        )}
    >
        <Icon className="w-5 h-5" />
        {label}
    </Link>
);

export const DashboardLayout = ({ children, title }) => {
    const { user } = useAuth();
    const location = useLocation();

    const menuItems = {
        admin: [
            { icon: LayoutDashboard, label: 'Overview', path: '/dashboard/admin' },
            { icon: Users, label: 'Clients', path: '/dashboard/admin/clients' },
            { icon: Package, label: 'Production', path: '/dashboard/admin/production' },
            { icon: BarChart3, label: 'Analytics', path: '/dashboard/admin/analytics' },
        ],
        staff: [
            { icon: LayoutDashboard, label: 'My Portal', path: '/dashboard/staff' },
            { icon: CalendarCheck, label: 'Attendance', path: '/dashboard/staff/attendance' },
            { icon: PlaneTakeoff, label: 'Leave Requests', path: '/dashboard/staff/leaves' },
            { icon: Wallet, label: 'Payroll', path: '/dashboard/staff/salary' },
        ],
        customer: [
            { icon: LayoutDashboard, label: 'My Orders', path: '/dashboard/customer' },
            { icon: Clock, label: 'Enquiries', path: '/dashboard/customer/enquiries' },
            { icon: CreditCard, label: 'Billings', path: '/dashboard/customer/billing' },
            { icon: MapPin, label: 'Tracking', path: '/dashboard/customer/tracking' },
        ]
    };

    const currentMenu = menuItems[user?.role] || menuItems.customer;

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Dashboard Sidebar */}
            <aside className="w-72 bg-white border-r border-gray-100 p-8 hidden lg:flex flex-col">
                <div className="mb-10">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Fusion Portal</p>
                    <h2 className="text-xl font-bold font-heading text-coffee-dark">{title}</h2>
                </div>

                <nav className="space-y-2 flex-grow">
                    {currentMenu.map((item) => (
                        <SidebarItem
                            key={item.path}
                            icon={item.icon}
                            label={item.label}
                            path={item.path}
                            active={location.pathname === item.path}
                        />
                    ))}
                </nav>

                <div className="mt-auto p-4 bg-sky-blue-light rounded-2xl">
                    <p className="text-xs font-bold text-coffee-dark mb-1">System Support</p>
                    <p className="text-[10px] text-gray-500 mb-3">Enterprise helpdesk available 24/7</p>
                    <button className="w-full py-2 bg-coffee-dark text-white text-[10px] font-bold rounded-lg uppercase tracking-wider">
                        Open Ticket
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-6 lg:p-12 overflow-y-auto pt-24 lg:pt-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {children}
                </motion.div>
            </main>
        </div>
    );
};
