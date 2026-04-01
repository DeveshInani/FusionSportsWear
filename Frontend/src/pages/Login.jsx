import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, ShoppingBag, ArrowLeft, ShieldCheck, Zap, Cpu } from 'lucide-react';
import logo from '@/assets/logo.png';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        const result = await login(email, password);

        if (result.success) {
            let role = result.user?.role || 'customer';
            if (role === 'staff') role = 'customer';
            navigate(`/dashboard/${role}`);
        } else {
            setError(result.message);
        }
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-white selection:bg-primary-blue/10">
            {/* Left Section */}
            <div className="hidden lg:flex lg:w-1/2 bg-slate-900 p-24 flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
                    <div className="absolute top-20 right-20 w-[40rem] h-[40rem] bg-primary-blue/10 blur-[120px] rounded-full" />
                    <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent-red/5 blur-[100px] rounded-full" />
                </div>

                <Link to="/" className="flex items-center gap-3 group relative z-10 w-fit">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 shadow-2xl overflow-hidden p-2">
                        <img src={logo} alt="Fusion Sports Wear" className="w-full h-full object-contain" />
                    </div>
                    <div>
                        <span className="text-3xl font-black font-heading tracking-tighter text-white uppercase">
                            FUSION
                        </span>
                        <span className="text-[10px] block font-black tracking-[0.4em] -mt-1 text-primary-blue uppercase">
                            Sports Wear
                        </span>
                    </div>
                </Link>

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-8">
                        <span className="w-12 h-1 bg-primary-blue rounded-full" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-blue">Member Access</span>
                    </div>
                    <h1 className="text-6xl font-black text-white mb-10 leading-[0.85] tracking-tighter uppercase">
                        Welcome <br />
                        <span className="text-primary-blue">Back.</span>
                    </h1>
                    <p className="text-slate-400 text-xl font-medium leading-relaxed max-w-lg border-l-4 border-slate-800 pl-8">
                        Please enter your credentials to access your production management and order tracking portal.
                    </p>
                </div>

                <div className="flex gap-12 relative z-10">
                    <div className="flex items-center gap-5">
                        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl group hover:bg-white/10 transition-colors">
                            <ShieldCheck className="text-primary-blue w-7 h-7" />
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Secure</p>
                            <p className="text-xs text-white font-bold tracking-tight">SSL Security</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-5">
                        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl group hover:bg-white/10 transition-colors">
                            <Cpu className="text-accent-red w-7 h-7" />
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Access</p>
                            <p className="text-xs text-white font-bold tracking-tight">Member Login</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Login Interface */}
            <div className="flex-grow flex items-center justify-center p-8 md:p-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full blur-3xl -mr-32 -mt-32" />
                
                <Link to="/" className="lg:hidden absolute top-10 left-10 flex items-center gap-3 text-slate-900 font-black uppercase text-[10px] tracking-widest group">
                    <ArrowLeft className="w-5 h-5 text-primary-blue group-hover:-translate-x-1 transition-transform" /> Back Home
                </Link>

                <div className="w-full max-w-md relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="mb-16">
                            <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter uppercase leading-none">Account <span className="text-primary-blue">Login</span></h2>
                            <p className="text-slate-400 font-medium">Enter your credentials for secure account access.</p>
                        </div>

                        {error && (
                            <motion.div 
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="mb-10 p-6 bg-red-50 border border-red-100 text-red-600 rounded-3xl flex items-center gap-4"
                            >
                                <Zap className="w-6 h-6 shrink-0" />
                                <div className="text-xs font-black uppercase tracking-widest">{error}</div>
                            </motion.div>
                        )}

                        <form className="space-y-10" onSubmit={handleLogin}>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                                <div className="relative group/input">
                                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5 group-focus-within/input:text-primary-blue transition-colors" />
                                    <input
                                        type="email" required
                                        className="w-full pl-16 pr-8 py-6 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:bg-white focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all font-bold placeholder:text-slate-300 shadow-sm"
                                        placeholder="admin@entity.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between items-end mr-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Password</label>
                                    <button type="button" className="text-[9px] font-black text-accent-red uppercase hover:underline tracking-widest">Forgot Password?</button>
                                </div>
                                <div className="relative group/input">
                                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5 group-focus-within/input:text-primary-blue transition-colors" />
                                    <input
                                        type="password" required
                                        className="w-full pl-16 pr-8 py-6 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:bg-white focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all font-bold placeholder:text-slate-300 shadow-sm"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="pt-6">
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full py-6 bg-slate-900 text-white font-black uppercase text-[11px] tracking-[0.3em] rounded-[1.5rem] shadow-2xl shadow-slate-900/20 hover:bg-primary-blue hover:-translate-y-1.5 transition-all flex items-center justify-center gap-4 disabled:opacity-50 group"
                                >
                                    {isLoading ? 'Checking...' : 'Login Now'} <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </form>

                        <div className="mt-16 pt-10 border-t border-slate-50 text-center lg:text-left">
                            <p className="text-slate-400 font-medium text-sm">
                                Not a partner yet? <br className="md:hidden" />
                                <Link to="/signup" className="text-primary-blue font-black hover:bg-primary-blue/5 p-2 rounded-lg transition-colors uppercase text-[10px] tracking-widest ml-4">Register Here</Link>
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};
