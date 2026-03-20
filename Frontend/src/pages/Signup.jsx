import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ShoppingBag, ArrowLeft, ShieldCheck, UserPlus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const { signup } = useAuth();

    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSignup = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        const result = await signup(name, email, password);

        if (result.success) {
            navigate('/dashboard/customer');
        } else {
            setError(result.message);
        }
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-white">
            {/* Left: Brand / Image */}
            <div className="hidden lg:flex lg:w-1/2 bg-primary-blue p-20 flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-20 right-20 w-96 h-96 border-8 border-white/10 rounded-full" />
                    <div className="absolute bottom-20 left-20 w-64 h-64 border-2 border-accent-red/20 rounded-full" />
                </div>

                <Link to="/" className="flex items-center gap-2 group relative z-10 w-fit">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg shadow-black/10">
                        <ShoppingBag className="text-primary-blue w-7 h-7" />
                    </div>
                    <div>
                        <span className="text-2xl font-bold font-heading tracking-tight text-white">
                            FUSION
                        </span>
                        <span className="text-xs block font-black tracking-[0.3em] -mt-1 text-accent-red">
                            SPORTS WEAR
                        </span>
                    </div>
                </Link>

                <div className="relative z-10">
                    <h1 className="text-6xl font-black font-heading text-white mb-8 leading-[0.9] tracking-tighter">
                        Join the <br />
                        <span className="text-accent-red font-black">Fusion Network</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-md leading-relaxed">
                        Create your account to browse our full institutional catalogue, track enquiries, and manage your bulk orders seamlessly.
                    </p>
                </div>

                <div className="flex gap-10 relative z-10">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white/5 border border-white/10 rounded-2xl">
                            <ShieldCheck className="text-accent-red w-6 h-6" />
                        </div>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Verify <br /> Security</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white/5 border border-white/10 rounded-2xl">
                            <UserPlus className="text-accent-red w-6 h-6" />
                        </div>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Quick <br /> Setup</p>
                    </div>
                </div>
            </div>

            {/* Right: Signup Form */}
            <div className="flex-grow flex items-center justify-center p-8 md:p-20">
                <Link to="/login" className="lg:hidden absolute top-8 left-8 flex items-center gap-2 text-primary-blue font-black uppercase text-xs tracking-widest">
                    <ArrowLeft className="w-5 h-5 text-accent-red" /> Back to Login
                </Link>

                <div className="w-full max-w-md">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="text-center mb-10 lg:text-left">
                            <h2 className="text-4xl font-black font-heading text-primary-blue mb-2 tracking-tighter">Create Account</h2>
                            <p className="text-slate-400 font-medium">Join our platform for institutional procurement.</p>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl font-medium">
                                {error}
                            </div>
                        )}

                        <form className="space-y-6" onSubmit={handleSignup}>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        type="text"
                                        required
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all font-medium placeholder:text-slate-300 shadow-sm"
                                        placeholder="John Doe"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        type="email"
                                        required
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all font-medium placeholder:text-slate-300 shadow-sm"
                                        placeholder="name@institution.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Create Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        type="password"
                                        required
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all font-medium placeholder:text-slate-300 shadow-sm"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full py-5 bg-primary-blue text-white font-black uppercase text-xs tracking-[0.2em] rounded-2xl shadow-xl shadow-primary-blue/20 hover:bg-accent-red hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                                >
                                    {isLoading ? 'Creating Account...' : 'Get Started Now'} <UserPlus className="w-5 h-5 ml-2" />
                                </button>
                            </div>
                        </form>

                        <div className="mt-12 text-center lg:text-left">
                            <p className="text-slate-400 font-medium text-sm">
                                Already have an account? <br className="md:hidden" />
                                <Link to="/login" className="text-primary-blue font-black hover:underline uppercase text-[10px] tracking-widest ml-2">Login instead</Link>
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};
