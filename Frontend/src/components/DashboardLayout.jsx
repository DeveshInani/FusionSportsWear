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
    Wallet,
    LogOut,
    Palette,
    Sparkles
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../utils/cn';

const SidebarItem = ({ icon: Icon, label, path, active }) => (
    <Link
        to={path}
        className={cn(
            "flex items-center gap-3 px-6 py-3 rounded-xl transition-all font-medium",
            active
                ? "bg-primary-blue text-white shadow-xl shadow-primary-blue/20"
                : "text-slate-500 hover:bg-slate-50 hover:text-primary-blue"
        )}
    >
        <Icon className="w-5 h-5" />
        {label}
    </Link>
);

export const DashboardLayout = ({ children, title }) => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const menuItems = {
        admin: [
            { icon: LayoutDashboard, label: 'Overview', path: '/dashboard/admin' },
            { icon: Clock, label: 'Product Enquiries', path: '/dashboard/admin/enquiries' },
            { icon: Users, label: 'Staff Management', path: '/dashboard/admin/staff' },
            { icon: Users, label: 'Clients', path: '/dashboard/admin/clients' },
            { icon: Sparkles, label: 'Custom Orders', path: '/dashboard/admin/custom-orders' },
            { icon: Package, label: 'Production', path: '/dashboard/admin/production' },
            { icon: BarChart3, label: 'Analytics', path: '/dashboard/admin/analytics' },
        ],
        staff: [
            { icon: LayoutDashboard, label: 'My Portal', path: '/dashboard/staff' },
            { icon: CalendarCheck, label: 'Attendance', path: '/dashboard/staff/attendance' },
            { icon: Wallet, label: 'Payroll', path: '/dashboard/staff/salary' },
            { icon: Users, label: 'My Information', path: '/dashboard/staff/info' },
        ],
        customer: [
            { icon: LayoutDashboard, label: 'My Orders', path: '/dashboard/customer' },
            { icon: Palette, label: 'Design Studio', path: '/design-studio' },
            { icon: Clock, label: 'Enquiries', path: '/dashboard/customer/enquiries' },
            { icon: CreditCard, label: 'Billings', path: '/dashboard/customer/billing' },
            { icon: MapPin, label: 'Tracking', path: '/dashboard/customer/tracking' },
        ]
    };

    const userRole = user?.role || 'customer';
    const currentMenu = menuItems[userRole] || menuItems.customer;

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Dashboard Sidebar */}
            <aside className="w-72 bg-white border-r border-gray-100 p-8 hidden lg:flex flex-col">
                <div className="mb-10">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Fusion Portal</p>
                    <h2 className="text-xl font-black font-heading text-primary-blue tracking-tight">{title}</h2>
                </div>

                <nav className="space-y-2 grow overflow-y-auto">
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

                <div className="mt-8 space-y-4">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-6 py-3 rounded-xl text-red-500 hover:bg-red-50 font-bold transition-all"
                    >
                        <LogOut className="w-5 h-5" /> Sign Out
                    </button>

                    <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                        <p className="text-xs font-black text-primary-blue mb-2 uppercase tracking-widest">Enterprise Support</p>
                        <p className="text-[10px] text-slate-500 mb-4 font-medium leading-relaxed">Helpdesk available 24/7 for partners.</p>
                        <button className="w-full py-3 bg-primary-blue text-white text-[10px] font-black rounded-xl uppercase tracking-[0.2em] shadow-lg hover:bg-accent-red transition-all">
                            Open Ticket
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="grow p-6 lg:p-12 overflow-y-auto pt-24 lg:pt-12">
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
