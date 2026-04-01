import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import {
    LayoutDashboard,
    Package,
    Clock,
    CreditCard,
    MapPin,
    Users,
    BarChart3,
    CalendarCheck,
    LogOut,
    Palette,
    Sparkles,
    Settings,
    Shield,
    Box,
    ExternalLink,
    MessageSquare,
    ChevronLeft,
    ChevronRight,
    Menu
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from '@/assets/logo.png';
import { cn } from '@/utils/cn';
import { AnimatePresence } from 'framer-motion';

const SidebarItem = ({ icon: Icon, label, path, active, collapsed, emoji }) => (
    <Link
        to={path}
        className={cn(
            "flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-heading font-semibold text-xs tracking-wide group relative",
            active
                ? "bg-primary-blue text-white shadow-lg shadow-primary-blue/20"
                : "text-slate-400 hover:bg-white/5 hover:text-white",
            collapsed && "px-0 justify-center"
        )}
        title={collapsed ? label : ""}
    >
        <AnimatePresence mode="wait">
            {collapsed ? (
                <motion.span 
                    key="emoji"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.2, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="text-lg leading-none"
                >
                    {emoji}
                </motion.span>
            ) : (
                <motion.div
                    key="icon"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-4 w-full"
                >
                    <Icon className={cn("w-4.5 h-4.5 transition-transform shrink-0", active ? "scale-110" : "group-hover:scale-110")} />
                    <span className="whitespace-nowrap">{label}</span>
                </motion.div>
            )}
        </AnimatePresence>
        {active && collapsed && (
            <motion.div 
                layoutId="active-indicator"
                className="absolute right-0 w-1.5 h-8 bg-white rounded-l-full shadow-lg"
            />
        )}
    </Link>
);

export const DashboardLayout = ({ children, title }) => {
    const { user, logout } = useAuth();
    const [isCollapsed, setIsCollapsed] = React.useState(() => {
        const saved = localStorage.getItem('admin_sidebar_collapsed');
        return saved === 'true';
    });

    React.useEffect(() => {
        localStorage.setItem('admin_sidebar_collapsed', isCollapsed);
    }, [isCollapsed]);

    const location = useLocation();
    const navigate = useNavigate();

    const menuItems = {
        admin: [
            { icon: LayoutDashboard, label: 'Overview', path: '/dashboard/admin', emoji: '📊' },
            { icon: MessageSquare, label: 'Enquiries', path: '/dashboard/admin/enquiries', emoji: '📧' },
            { icon: Sparkles, label: 'Custom Orders', path: '/dashboard/admin/custom-orders', emoji: '✨' },
            { icon: Users, label: 'Staff Members', path: '/dashboard/admin/staff', emoji: '👥' },
            { icon: CalendarCheck, label: 'Attendance', path: '/dashboard/admin/attendance', emoji: '📅' },
            { icon: Box, label: 'Inventory', path: '/dashboard/admin/production', emoji: '📦' },
            { icon: Settings, label: 'Settings', path: '/dashboard/admin/settings', emoji: '⚙️' },
        ],
        staff: [
            { icon: LayoutDashboard, label: 'Overview', path: '/dashboard/staff', emoji: '📊' },
            { icon: CalendarCheck, label: 'Attendance', path: '/dashboard/staff/attendance', emoji: '📅' },
            { icon: CreditCard, label: 'Finance', path: '/dashboard/staff/salary', emoji: '💳' },
            { icon: Shield, label: 'Support', path: '/dashboard/staff/info', emoji: '🛡️' },
        ],
        customer: [
            { icon: LayoutDashboard, label: 'My Orders', path: '/dashboard/customer', emoji: '🛍️' },
            { icon: Palette, label: 'Design Studio', path: '/design-studio', emoji: '🎨' },
            { icon: Clock, label: 'Enquiries', path: '/dashboard/customer/enquiries', emoji: '📧' },
            { icon: CreditCard, label: 'Payments', path: '/dashboard/customer/billing', emoji: '💳' },
            { icon: MapPin, label: 'Tracking', path: '/dashboard/customer/tracking', emoji: '📍' },
        ]
    };

    const userRole = user?.role || 'customer';
    const currentMenu = menuItems[userRole] || menuItems.customer;

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-slate-50 flex selection:bg-primary-blue/10 selection:text-primary-blue font-body overflow-hidden">
            {/* Sidebar */}
            <motion.aside 
                initial={false}
                animate={{ width: isCollapsed ? 80 : 288 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="bg-slate-950 p-4 lg:p-6 hidden lg:flex flex-col relative overflow-hidden border-r border-white/5 shrink-0"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-blue/5 rounded-full blur-[100px] -mr-32 -mt-32" />
                
                <div className="mb-10 relative z-10">
                    <motion.div 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className={cn(
                            "flex items-center mb-8 px-2 transition-all cursor-pointer group/logo", 
                            isCollapsed ? "justify-center" : "gap-3"
                        )}
                        title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
                    >
                        <motion.div 
                            animate={{ 
                                scale: isCollapsed ? 1.4 : 1,
                                rotate: isCollapsed ? [0, -5, 5, 0] : 0 
                            }}
                            transition={{ duration: 0.5 }}
                            className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-xl overflow-hidden p-1 shrink-0 group-hover/logo:shadow-primary-blue/20 group-hover/logo:shadow-2xl transition-all"
                        >
                            <img src={logo} alt="Fusion" className="w-full h-full object-contain" />
                        </motion.div>
                        <AnimatePresence>
                            {!isCollapsed && (
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    className="select-none"
                                >
                                    <span className="text-lg font-black text-white tracking-tight block leading-none group-hover/logo:text-primary-blue transition-colors">FUSION</span>
                                    <span className="text-[7px] font-bold text-primary-blue uppercase tracking-[0.3em]">Institutional</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                    
                    <div className={cn(
                        "bg-white/5 border border-white/10 rounded-2xl flex items-center group hover:bg-white/10 transition-all cursor-pointer overflow-hidden",
                        isCollapsed ? "justify-center p-2" : "gap-3 p-4"
                    )}>
                        <div className="w-10 h-10 rounded-full bg-primary-blue flex items-center justify-center text-white font-black text-sm shadow-inner uppercase shrink-0">
                            {user?.name?.[0] || 'U'}
                        </div>
                        <AnimatePresence>
                            {!isCollapsed && (
                                <motion.div 
                                    initial={{ opacity: 0, width: 0 }}
                                    animate={{ opacity: 1, width: "auto" }}
                                    exit={{ opacity: 0, width: 0 }}
                                    className="overflow-hidden"
                                >
                                    <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-0.5">Admin Account</p>
                                    <h2 className="text-xs font-bold text-white tracking-tight truncate">{user?.name || 'Admin'}</h2>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                <nav className="space-y-1 grow overflow-y-auto relative z-10 custom-scrollbar pr-2 scrollbar-none">
                    {currentMenu.map((item) => (
                        <SidebarItem
                            key={item.path}
                            icon={item.icon}
                            emoji={item.emoji}
                            label={item.label}
                            path={item.path}
                            active={location.pathname === item.path}
                            collapsed={isCollapsed}
                        />
                    ))}
                </nav>

                <div className={cn("mt-8 relative z-10 pt-6 border-t border-white/5", isCollapsed ? "space-y-6" : "space-y-4")}>
                    <button
                        onClick={handleLogout}
                        title="Logout"
                        className={cn(
                            "w-full flex items-center rounded-2xl bg-white/5 text-slate-400 font-heading font-semibold text-xs tracking-wide hover:bg-red-500/10 hover:text-red-500 transition-all group",
                            isCollapsed ? "justify-center py-4 px-0" : "gap-4 px-6 py-4"
                        )}
                    >
                        <LogOut className="w-4.5 h-4.5 shrink-0" /> 
                        {!isCollapsed && <span>Logout</span>}
                    </button>

                    <AnimatePresence>
                        {!isCollapsed && (
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                className="p-6 bg-gradient-to-br from-primary-blue/10 to-transparent rounded-3xl border border-white/5 relative overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 p-3">
                                    <ExternalLink className="w-3.5 h-3.5 text-white/10 group-hover:text-primary-blue transition-colors" />
                                </div>
                                <p className="text-[10px] font-bold text-primary-blue mb-2 uppercase tracking-widest">Support Portal</p>
                                <p className="text-[10px] text-slate-400 mb-4 font-medium leading-relaxed">Need help with custom design or bulk orders?</p>
                                <button className="w-full py-3 bg-primary-blue text-white text-[10px] font-bold rounded-xl uppercase tracking-widest shadow-lg hover:brightness-110 transition-all">
                                    Chat with us
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0 bg-white relative overflow-y-auto custom-scrollbar">
                <div className="p-6 lg:p-12 pt-24 lg:pt-12 min-h-screen">
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(circle_at_100%_0%,rgba(251,44,54,0.03),transparent)]" />
                
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="relative z-10"
                >
                    <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <span className="w-6 h-0.5 bg-primary-blue rounded-full" />
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Admin Console</span>
                            </div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none">{title}</h1>
                        </div>
                        
                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-2 mr-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">
                                        {i === 3 ? '+' : ''}
                                    </div>
                                ))}
                            </div>
                            <button className="p-3 rounded-xl bg-slate-50 text-slate-400 hover:bg-primary-blue hover:text-white transition-all border border-slate-100 group">
                                <Settings className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                            </button>
                        </div>
                    </div>
                    {children}
                </motion.div>
                </div>
            </main>
        </div>
    );
};
