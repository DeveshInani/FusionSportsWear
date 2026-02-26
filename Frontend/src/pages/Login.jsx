import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, ShoppingBag, ArrowLeft, ShieldCheck, UserCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [selectedRole, setSelectedRole] = useState('customer');
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleLogin = (e) => {
        e.preventDefault();

        // Mock user identification based on selection for demo/dev purposes
        const mockUser = {
            id: Date.now(),
            name: email.split('@')[0] || 'Member',
            email: email || 'user@fusion.com',
            role: selectedRole,
        };

        login(mockUser);
        navigate(`/dashboard/${selectedRole}`);
    };

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-white">
            {/* Left: Brand / Image */}
            <div className="hidden lg:flex lg:w-1/2 bg-coffee-dark p-20 flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-20 right-20 w-96 h-96 border-8 border-white rounded-full" />
                    <div className="absolute bottom-20 left-20 w-64 h-64 border-2 border-sky-blue rounded-full" />
                </div>

                <Link to="/" className="flex items-center gap-2 group relative z-10 w-fit">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center transition-transform group-hover:scale-110">
                        <ShoppingBag className="text-coffee-dark w-7 h-7" />
                    </div>
                    <div>
                        <span className="text-2xl font-bold font-heading tracking-tight text-white">
                            FUSION
                        </span>
                        <span className="text-xs block font-medium tracking-widest -mt-1 text-sky-blue">
                            SPORTS WEAR
                        </span>
                    </div>
                </Link>

                <div className="relative z-10">
                    <h1 className="text-5xl font-bold font-heading text-white mb-8 leading-tight">
                        Institutional <br />
                        <span className="text-sky-blue">Portals Access</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-md leading-relaxed">
                        Manage your bulk orders, view real-time production status, and access exclusive catalogue pricing for registered partners.
                    </p>
                </div>

                <div className="flex gap-10 relative z-10">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white/5 rounded-lg">
                            <ShieldCheck className="text-sky-blue w-6 h-6" />
                        </div>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Secure SSL <br /> Encrypted</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white/5 rounded-lg">
                            <LogIn className="text-sky-blue w-6 h-6" />
                        </div>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">One-Click <br /> Auth</p>
                    </div>
                </div>
            </div>

            {/* Right: Login Form */}
            <div className="flex-grow flex items-center justify-center p-8 md:p-20">
                <Link to="/" className="lg:hidden absolute top-8 left-8 flex items-center gap-2 text-coffee font-bold">
                    <ArrowLeft className="w-5 h-5" /> Back
                </Link>

                <div className="w-full max-w-md">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="text-center mb-10 lg:text-left">
                            <h2 className="text-3xl font-bold font-heading text-coffee-dark mb-2">Partner Login</h2>
                            <p className="text-gray-500">Please select your portal and enter credentials.</p>
                        </div>

                        <form className="space-y-6" onSubmit={handleLogin}>
                            {/* Role Selection Tabs */}
                            <div className="flex p-1 bg-gray-50 rounded-2xl mb-8">
                                {['admin', 'staff', 'customer'].map(role => (
                                    <button
                                        key={role}
                                        type="button"
                                        onClick={() => setSelectedRole(role)}
                                        className={`flex-grow py-2.5 text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all ${selectedRole === role
                                                ? 'bg-coffee-dark text-white shadow-lg shadow-black/20'
                                                : 'text-gray-400 hover:text-coffee-dark'
                                            }`}
                                    >
                                        {role}
                                    </button>
                                ))}
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Work Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        type="email"
                                        required
                                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-coffee/20 outline-none transition-all"
                                        placeholder="name@institution.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-end">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Password</label>
                                    <button type="button" className="text-[10px] font-bold text-coffee uppercase hover:underline">Forgot?</button>
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        type="password"
                                        required
                                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-coffee/20 outline-none transition-all"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    className="w-full py-4 bg-coffee text-white font-bold rounded-2xl shadow-lg hover:bg-coffee-dark hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
                                >
                                    Log In to Dashboard <LogIn className="w-5 h-5" />
                                </button>
                            </div>
                        </form>

                        <div className="mt-12 text-center">
                            <p className="text-gray-500 text-sm">
                                New institutional client? <br className="md:hidden" />
                                <Link to="/contact" className="text-coffee font-bold hover:underline">Request Partner Account</Link>
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};
