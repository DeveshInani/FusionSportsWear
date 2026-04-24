import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, ShoppingBag, User, LogOut, LayoutDashboard, Settings, Bell, Search } from 'lucide-react';
import logo from '@/assets/logo.png';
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
    { name: 'What We Serve', path: '/what-we-serve' },
    {
        name: 'Catalogue',
        path: '/catalogue',
        sections: [
            { label: 'Sports Wear', group: 'sports', items: sportsCategories },
            { label: 'Uniform Wear', group: 'uniform', items: uniformCategories }
        ]
    },
    { name: 'Our Process', path: '/our-process' },
    { name: 'Design Studio', path: '/design-studio' },
    { name: 'Contact Us', path: '/contact' },
];

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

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
        const role = user.role_id === 1 ? 'admin' : 'customer';
        return `/dashboard/${role}`;
    };

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6',
                isScrolled ? 'py-3' : 'py-6'
            )}
        >
            <div className={cn(
                "max-w-7xl mx-auto rounded-full transition-all duration-500 flex items-center justify-between px-8 py-3",
                isScrolled 
                    ? "bg-white/90 backdrop-blur-md shadow-[0_8px_32px_rgba(14,165,233,0.15)] border border-primary-blue/10" 
                    : "bg-transparent"
            )}>
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center transition-all duration-500 group-hover:rotate-12 shadow-lg shadow-primary-blue/10 overflow-hidden border border-slate-50">
                        <img src={logo} alt="Fusion Sports Wear" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col">
                        <span className={cn(
                            "text-xl font-black font-heading tracking-tighter leading-none transition-colors",
                            isScrolled ? "text-slate-900" : "text-slate-900"
                        )}>
                            FUSION
                        </span>
                        <span className="text-[9px] font-bold tracking-[0.3em] text-accent-red uppercase">
                            Sports Wear
                        </span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center gap-10">
                    {navItems.map((item) => (
                        <div
                            key={item.name}
                            className="relative"
                            onMouseEnter={() => item.sections && setActiveDropdown(item.name)}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <Link
                                to={item.path}
                                className={cn(
                                    "text-[11px] font-black uppercase tracking-[0.1em] transition-all hover:text-primary-blue flex items-center gap-1",
                                    location.pathname === item.path ? "text-primary-blue" : "text-slate-600"
                                )}
                            >
                                {item.name}
                                {item.sections && <ChevronDown className={cn("w-3.5 h-3.5 transition-transform", activeDropdown === item.name && "rotate-180")} />}
                            </Link>

                            <AnimatePresence>
                                {item.sections && activeDropdown === item.name && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute top-full -left-10 mt-4 w-[480px] bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden p-8 grid grid-cols-2 gap-8"
                                    >
                                        {item.sections.map((section) => (
                                            <div key={section.label}>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-primary-blue mb-4 flex items-center gap-2">
                                                    <span className="w-4 h-0.5 bg-primary-blue rounded-full" />
                                                    {section.label}
                                                </p>
                                                <div className="space-y-1.5">
                                                    {section.items.map((cat) => (
                                                        <Link
                                                            key={cat}
                                                            to={`/catalogue?group=${section.group}&category=${cat}`}
                                                            className="block py-1 text-xs text-slate-500 hover:text-primary-blue hover:pl-2 transition-all font-bold"
                                                        >
                                                            {cat}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <button className="hidden md:flex p-2.5 rounded-full text-slate-400 hover:text-primary-blue hover:bg-primary-blue/5 transition-all">
                        <Search className="w-5 h-5" />
                    </button>
                    
                    {user ? (
                        <div className="relative">
                            <button
                                onClick={() => setShowProfileMenu(!showProfileMenu)}
                                className="flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-slate-50 border border-slate-100 hover:bg-white transition-all group shadow-sm"
                            >
                                <div className="w-8 h-8 bg-primary-blue rounded-full flex items-center justify-center text-[10px] text-white font-black shadow-md shadow-primary-blue/20">
                                    {user.name[0]}
                                </div>
                                <span className="text-[11px] font-black text-slate-700 uppercase tracking-wider hidden sm:inline">
                                    Account
                                </span>
                                <ChevronDown className={cn("w-4 h-4 text-slate-400 transition-transform duration-300", showProfileMenu && "rotate-180")} />
                            </button>

                            <AnimatePresence>
                                {showProfileMenu && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute top-full right-0 mt-3 w-64 bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden py-3"
                                    >
                                        <div className="px-6 py-4 border-b border-slate-50 mb-2">
                                            <p className="text-xs font-black text-slate-900 truncate uppercase tracking-tight">{user.name}</p>
                                            <p className="text-[9px] font-bold text-primary-blue uppercase tracking-widest mt-1">
                                                {user.role_id === 1 ? 'Admin' : 'Customer'}
                                            </p>
                                        </div>
                                        <Link to={getDashboardPath()} className="flex items-center gap-3 px-6 py-3 text-xs font-bold text-slate-600 hover:bg-primary-blue/5 hover:text-primary-blue transition-colors">
                                            <LayoutDashboard className="w-4 h-4" /> My Dashboard
                                        </Link>
                                        <Link to="/settings" className="flex items-center gap-3 px-6 py-3 text-xs font-bold text-slate-600 hover:bg-primary-blue/5 hover:text-primary-blue transition-colors">
                                            <Settings className="w-4 h-4" /> Settings
                                        </Link>
                                        <div className="px-3 mt-3 pt-3 border-t border-slate-50">
                                            <button
                                                onClick={handleLogout}
                                                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-sm"
                                            >
                                                <LogOut className="w-4 h-4" /> Logout
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <Link
                            to="/login"
                            className="px-6 py-3 rounded-full bg-primary-blue text-white text-[11px] font-black uppercase tracking-[0.15em] shadow-lg shadow-primary-blue/30 hover:bg-slate-900 transition-all active:scale-95"
                        >
                            Sign In
                        </Link>
                    )}

                    {/* Mobile Toggle */}
                    <button
                        className="lg:hidden p-2 rounded-xl text-slate-900 hover:bg-slate-100 transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white mt-4 rounded-3xl overflow-hidden shadow-2xl border border-slate-100"
                    >
                        <div className="flex flex-col p-8 gap-6">
                            {navItems.map((item) => (
                                <div key={item.name} className="flex flex-col gap-3">
                                    <Link
                                        to={item.path}
                                        className="text-slate-900 font-black text-xl tracking-tight hover:text-primary-blue transition-colors"
                                    >
                                        {item.name}
                                    </Link>
                                    {item.sections && (
                                        <div className="grid grid-cols-2 gap-4 pl-4 border-l-2 border-slate-50">
                                            {item.sections.map((section) => (
                                                <div key={section.label} className="space-y-2">
                                                    <p className="text-[9px] font-black text-primary-blue uppercase tracking-widest">{section.label}</p>
                                                    {section.items.slice(0, 3).map(cat => (
                                                        <Link
                                                            key={cat}
                                                            to={`/catalogue?group=${section.group}&category=${cat}`}
                                                            className="block text-xs text-slate-500 font-bold"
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
                            <div className="pt-6 mt-6 border-t border-slate-100">
                                {!user ? (
                                    <Link
                                        to="/login"
                                        className="w-full bg-primary-blue text-white py-4 rounded-2xl text-center font-black uppercase text-[11px] tracking-widest shadow-xl shadow-primary-blue/20 block"
                                    >
                                        Login
                                    </Link>
                                ) : (
                                    <button onClick={handleLogout} className="w-full bg-red-50 text-red-600 py-4 rounded-2xl text-center font-black uppercase text-[11px] tracking-widest">
                                        Logout
                                    </button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
