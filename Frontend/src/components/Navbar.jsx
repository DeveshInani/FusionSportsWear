import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, ShoppingBag, User, LogOut, LayoutDashboard, Settings } from 'lucide-react';
import { cn } from '../utils/cn';
import { useAuth } from '../hooks/useAuth';

const categories = [
    'T-Shirts', 'Shirts', 'Pants', 'Tracks', 'Jerseys', 'Hoodies', 'Sports Wear'
];

const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    {
        name: 'Product Catalogue',
        path: '/catalogue',
        dropdown: categories
    },
    { name: 'Manufacturing Process', path: '/manufacturing' },
    { name: 'Printing Technologies', path: '/printing' },
    { name: 'Quality Assurance', path: '/quality' },
    { name: 'Infrastructure', path: '/infrastructure' },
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
            setIsScrolled(window.scrollY > 50);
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
        return `/dashboard/${user.role}`;
    };

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
                isScrolled ? 'bg-sky-blue-light/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent'
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-coffee-dark rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
                        <ShoppingBag className="text-white w-6 h-6" />
                    </div>
                    <div>
                        <span className={cn(
                            "text-xl font-bold font-heading tracking-tight",
                            isScrolled ? "text-coffee-dark" : "text-white drop-shadow-sm"
                        )}>
                            FUSION
                        </span>
                        <span className={cn(
                            "text-xs block font-medium tracking-widest -mt-1",
                            isScrolled ? "text-coffee" : "text-sky-blue"
                        )}>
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
                                    "text-sm font-medium transition-colors hover:text-coffee flex items-center gap-1",
                                    isScrolled ? "text-gray-800" : "text-white drop-shadow-sm",
                                    location.pathname === item.path && "text-coffee-dark font-bold"
                                )}
                            >
                                {item.name}
                                {item.dropdown && <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />}
                            </Link>

                            {item.dropdown && activeDropdown === item.name && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl overflow-hidden py-2 border border-sky-blue/20"
                                >
                                    {item.dropdown.map((cat) => (
                                        <Link
                                            key={cat}
                                            to={`/catalogue?category=${cat.toLowerCase().replace(' ', '-')}`}
                                            className="block px-6 py-2 text-sm text-gray-700 hover:bg-sky-blue-light hover:text-coffee-dark transition-colors"
                                        >
                                            {cat}
                                        </Link>
                                    ))}
                                </motion.div>
                            )}
                        </div>
                    ))}

                    {user ? (
                        <div className="relative">
                            <button
                                onClick={() => setShowProfileMenu(!showProfileMenu)}
                                className={cn(
                                    "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all shadow-sm",
                                    isScrolled ? "bg-white text-coffee-dark border border-sky-blue/30" : "bg-white/20 text-white backdrop-blur-sm"
                                )}
                            >
                                <div className="w-6 h-6 bg-sky-blue-dark rounded-full flex items-center justify-center text-[10px] text-white uppercase">
                                    {user.name[0]}
                                </div>
                                Profile
                                <ChevronDown className={cn("w-4 h-4 transition-transform", showProfileMenu && "rotate-180")} />
                            </button>

                            <AnimatePresence>
                                {showProfileMenu && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute top-full right-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-sky-blue/20 overflow-hidden py-2"
                                    >
                                        <div className="px-6 py-3 border-b border-gray-50 mb-2">
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{user.role}</p>
                                            <p className="text-sm font-bold text-coffee-dark truncate">{user.name}</p>
                                        </div>
                                        <Link to={getDashboardPath()} className="flex items-center gap-3 px-6 py-2.5 text-sm text-gray-700 hover:bg-sky-blue-light transition-colors">
                                            <LayoutDashboard className="w-4 h-4 text-sky-blue-dark" /> Dashboard
                                        </Link>
                                        <Link to="/settings" className="flex items-center gap-3 px-6 py-2.5 text-sm text-gray-700 hover:bg-sky-blue-light transition-colors">
                                            <Settings className="w-4 h-4 text-gray-400" /> Settings
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-3 px-6 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors mt-2"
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
                            className={cn(
                                "px-8 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg hover:shadow-sky-blue/20 active:scale-95",
                                isScrolled
                                    ? "bg-coffee-dark text-white hover:bg-black"
                                    : "bg-white text-coffee-dark hover:bg-sky-blue-light"
                            )}
                        >
                            Sign In
                        </Link>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button
                    className={cn(
                        "lg:hidden p-2 rounded-lg",
                        isScrolled ? "text-coffee-dark" : "text-white"
                    )}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white mt-4 rounded-3xl overflow-hidden shadow-2xl border border-sky-blue/20"
                    >
                        <div className="flex flex-col p-8 gap-4">
                            {user && (
                                <div className="flex items-center gap-4 p-4 bg-sky-blue-light rounded-2xl mb-4">
                                    <div className="w-12 h-12 bg-coffee-dark rounded-full flex items-center justify-center text-white font-bold text-xl">
                                        {user.name[0]}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-coffee-dark">{user.name}</p>
                                        <p className="text-[10px] font-bold text-coffee uppercase tracking-widest">{user.role}</p>
                                    </div>
                                </div>
                            )}
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    className="text-gray-700 font-bold text-lg hover:text-coffee transition-colors"
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="pt-4 mt-4 border-t border-gray-100 flex flex-col gap-4">
                                {user ? (
                                    <>
                                        <Link to={getDashboardPath()} className="flex items-center gap-2 font-bold text-coffee-dark">
                                            <LayoutDashboard className="w-5 h-5" /> Dashboard
                                        </Link>
                                        <button onClick={handleLogout} className="flex items-center gap-2 font-bold text-red-500">
                                            <LogOut className="w-5 h-5" /> Logout
                                        </button>
                                    </>
                                ) : (
                                    <Link
                                        to="/login"
                                        className="w-full bg-coffee-dark text-white py-4 rounded-2xl text-center font-bold"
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
