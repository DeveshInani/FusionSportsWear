import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, ShoppingBag, User, LogOut, LayoutDashboard, Settings } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useAuth } from '@/hooks/useAuth';

const sportsCategories = [
    'Jerseys', 'Tracks', 'T-Shirts', 'Shorts', 'Socks', 'Sports Kits'
];

const uniformCategories = [
    'Corporate Polos', 'Formal Shirts', 'School Hoodies', 'Socks', 'Ties', 'Shoes'
];

const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    {
        name: 'Product Catalogue',
        path: '/catalogue',
        sections: [
            { label: 'Sports Wear', group: 'sports', items: sportsCategories },
            { label: 'Uniform Wear', group: 'uniform', items: uniformCategories }
        ]
    },
    { name: 'Our Process', path: '/our-process' },
    { name: 'Contact Us', path: '/contact' },
];

export const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        setIsMobileMenuOpen(false);
        setActiveDropdown(null);
        setShowProfileMenu(false);
    }, [location.pathname]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const getDashboardPath = () => {
        if (!user) return '/login';
        // Simplified role mapping for frontend navigation
        const role = user.role_id === 1 ? 'admin' : user.role_id === 2 ? 'staff' : 'customer';
        return `/dashboard/${role}`;
    };

    const getRoleLabel = () => {
        if (!user) return '';
        if (user.role_id === 1) return 'Admin Account';
        if (user.role_id === 2) return 'Staff Account';
        return 'User Account';
    };

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4',
                'bg-[#0F172A]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl'
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="w-11 h-11 bg-accent-red rounded-xl flex items-center justify-center transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 shadow-lg shadow-accent-red/20">
                        <ShoppingBag className="text-white w-6 h-6" />
                    </div>
                    <div>
                        <span className="text-2xl font-black font-heading tracking-tighter text-white drop-shadow-md">
                            FUSION
                        </span>
                        <span className="text-[10px] block font-bold tracking-[0.3em] -mt-1 text-accent-red">
                            SPORTS WEAR
                        </span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center gap-8">
                    {navItems.map((item) => (
                        <div
                            key={item.name}
                            className="relative group"
                            onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <Link
                                to={item.path}
                                className={cn(
                                    "text-xs font-bold uppercase tracking-widest transition-all hover:text-accent-red flex items-center gap-2 relative group",
                                    location.pathname === item.path ? "text-white" : "text-white/70"
                                )}
                            >
                                {item.name}
                                {location.pathname === item.path && (
                                    <motion.div 
                                        layoutId="nav-underline"
                                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent-red"
                                    />
                                )}
                                {item.dropdown && <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />}
                            </Link>

                            {item.sections && activeDropdown === item.name && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="absolute top-full left-0 mt-4 w-[520px] bg-white rounded-2xl shadow-2xl overflow-hidden p-8 border border-slate-200 grid grid-cols-2 gap-10"
                                >
                                    {item.sections.map((section) => (
                                        <div key={section.label}>
                                            <Link
                                                to={`/catalogue?group=${section.group}`}
                                                className="block text-[11px] font-black uppercase tracking-[0.2em] text-accent-red mb-5 hover:opacity-80 transition-opacity"
                                            >
                                                {section.label}
                                            </Link>
                                            <div className="space-y-2">
                                                {section.items.map((cat) => (
                                                    <Link
                                                        key={cat}
                                                        to={`/catalogue?group=${section.group}&category=${cat}`}
                                                        className="block py-1 text-sm text-slate-600 hover:text-primary-blue transition-colors font-semibold border-l-2 border-transparent hover:border-accent-red pl-4 -ml-4"
                                                    >
                                                        {cat}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </motion.div>
                            )}
                        </div>
                    ))}

                    {user ? (
                        <div className="relative">
                            <button
                                onClick={() => setShowProfileMenu(!showProfileMenu)}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-lg bg-white/10 text-white backdrop-blur-md border border-white/10 hover:bg-white/20 hover:border-white/20"
                            >
                                <div className="w-7 h-7 bg-accent-red rounded-lg flex items-center justify-center text-[10px] text-white uppercase font-black shadow-inner">
                                    {user.name[0]}
                                </div>
                                Profile
                                <ChevronDown className={cn("w-4 h-4 transition-transform duration-300", showProfileMenu && "rotate-180")} />
                            </button>

                            <AnimatePresence>
                                {showProfileMenu && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute top-full right-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-sky-blue/20 overflow-hidden py-2"
                                    >
                                        <div className="px-6 py-4 border-b border-slate-100 mb-2 bg-slate-50/50">
                                            <p className="text-sm font-bold text-primary-blue truncate">{user.name}</p>
                                            <p className="text-[10px] font-black text-accent-red uppercase tracking-widest mt-1">
                                                {getRoleLabel()}
                                            </p>
                                        </div>
                                        <Link to={getDashboardPath()} className="flex items-center gap-3 px-6 py-3 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary-blue transition-colors">
                                            <LayoutDashboard className="w-4 h-4 text-primary-blue" /> Dashboard
                                        </Link>
                                        <Link to="/settings" className="flex items-center gap-3 px-6 py-3 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary-blue transition-colors">
                                            <Settings className="w-4 h-4 text-slate-400" /> Settings
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-3 px-6 py-3 text-sm text-red-600 font-bold hover:bg-red-50 transition-colors mt-2"
                                        >
                                            <LogOut className="w-4 h-4" /> Sign Out
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <Link
                            to="/login"
                            className="px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-xl shadow-accent-red/20 active:scale-95 bg-accent-red text-white hover:bg-red-700 hover:-translate-y-0.5"
                        >
                            Sign In
                        </Link>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button
                    className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="lg:hidden bg-[#0F172A]/95 backdrop-blur-2xl mt-4 rounded-3xl overflow-hidden shadow-2xl border border-white/10"
                    >
                        <div className="flex flex-col p-8 gap-4">
                            {user && (
                                <div className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl mb-6 border border-white/10">
                                    <div className="w-12 h-12 bg-accent-red rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg">
                                        {user.name[0]}
                                    </div>
                                    <div>
                                        <p className="text-base font-bold text-white">{user.name}</p>
                                        <p className="text-[10px] font-black text-accent-red uppercase tracking-[0.2em]">{getRoleLabel()}</p>
                                    </div>
                                </div>
                            )}
                            {navItems.map((item) => (
                                <div key={item.name} className="flex flex-col gap-2">
                                    <Link
                                        to={item.path}
                                        className="text-white font-bold text-lg hover:text-accent-red transition-colors"
                                    >
                                        {item.name}
                                    </Link>
                                    {item.sections && (
                                        <div className="pl-4 grid grid-cols-2 gap-4 mb-4">
                                            {item.sections.map((section) => (
                                                <div key={section.label} className="space-y-2">
                                                    <p className="text-[10px] font-black text-accent-red uppercase tracking-widest">{section.label}</p>
                                                    {section.items.slice(0, 4).map(cat => (
                                                        <Link
                                                            key={cat}
                                                            to={`/catalogue?group=${section.group}&category=${cat}`}
                                                            className="block text-xs text-white/70 font-bold"
                                                        >
                                                            {cat}
                                                        </Link>
                                                    ))}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                            <div className="pt-4 mt-4 border-t border-white/10 flex flex-col gap-4">
                                {user ? (
                                    <>
                                        <Link to={getDashboardPath()} className="flex items-center gap-2 font-bold text-white hover:text-sky-blue-light">
                                            <LayoutDashboard className="w-5 h-5" /> Dashboard
                                        </Link>
                                        <button onClick={handleLogout} className="flex items-center gap-2 font-bold text-red-300 hover:text-red-400">
                                            <LogOut className="w-5 h-5" /> Logout
                                        </button>
                                    </>
                                ) : (
                                    <Link
                                        to="/login"
                                        className="w-full bg-accent-red text-white py-4 rounded-2xl text-center font-bold shadow-lg"
                                    >
                                        Partner Login
                                    </Link>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
