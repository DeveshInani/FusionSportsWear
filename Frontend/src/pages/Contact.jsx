import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, Globe, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import api from '@/services/api';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/utils/cn';

const ContactInfoCard = ({ icon: Icon, title, content, subContent, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        viewport={{ once: true }}
        className="flex gap-6 p-8 rounded-[2rem] bg-white border border-slate-100 hover:shadow-xl hover:shadow-primary-blue/5 transition-all group"
    >
        <div className="w-14 h-14 bg-primary-blue/5 text-primary-blue rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary-blue group-hover:text-white transition-all duration-500 shadow-sm">
            <Icon className="w-6 h-6 transition-transform group-hover:scale-110" />
        </div>
        <div>
            <h4 className="font-black text-slate-400 mb-1 font-heading tracking-[0.2em] uppercase text-[9px]">{title}</h4>
            <p className="text-slate-900 text-sm font-bold leading-relaxed">{content}</p>
            {subContent && <p className="text-primary-blue text-[10px] font-black uppercase tracking-widest mt-1.5 opacity-60">{subContent}</p>}
        </div>
    </motion.div>
);

export const Contact = () => {
    const { user } = useAuth();
    const [status, setStatus] = useState('idle');
    const [errorMsg, setErrorMsg] = useState('');
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        institution: '',
        quantity_range: '50 - 200 Units',
        requirement_type: 'Custom Sportswear',
        message: ''
    });

    useEffect(() => {
        setFormData((prev) => ({
            ...prev,
            name: user?.name || '',
            email: user?.email || ''
        }));
    }, [user]);

    const handleWhatsAppChat = () => {
        const message = `Hi Fusion SportsWear! I'm interested in your services.

Name: ${formData.name}
Email: ${formData.email}
Organization: ${formData.institution}
Quantity: ${formData.quantity_range}
Type: ${formData.requirement_type}
Requirements: ${formData.message}

Please help me with my enquiry.`;

        const whatsappUrl = `https://wa.me/919849032961?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        setErrorMsg('');

        try {
            const payload = {
                name: formData.name,
                email: formData.email,
                message: `[Organization: ${formData.institution}] [Type: ${formData.requirement_type}] [Qty: ${formData.quantity_range}] ${formData.message}`,
                product_id: null,
                user_id: user?.id || null,
                quantity: 1
            };

            await api.post('/enquiries/', payload);
            setStatus('success');
            setFormData({
                name: user?.name || '',
                email: user?.email || '',
                institution: '',
                quantity_range: '50 - 200 Units',
                requirement_type: 'Custom Sportswear',
                message: ''
            });
            setTimeout(() => setStatus('idle'), 5000);
        } catch (error) {
            setStatus('error');
            setErrorMsg(error.response?.data?.detail || 'Failed to send enquiry. Please try again.');
        }
    };

    return (
        <div className="pt-32 pb-24 px-6 bg-slate-50 min-h-screen selection:bg-primary-blue/10">
            <div className="max-w-7xl mx-auto">
                <div className="mb-20 text-center lg:text-left">
                    <div className="flex items-center justify-center lg:justify-start gap-3 mb-6">
                        <span className="w-12 h-1 bg-primary-blue rounded-full" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-blue">Contact Us</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-[0.9] tracking-tighter uppercase">
                        Get In Touch <span className="text-primary-blue">With Us</span><br />
                        For Your Needs
                    </h1>
                </div>

                <div className="grid lg:grid-cols-12 gap-16 items-start">
                    {/* Left Side: Contact Information */}
                    <div className="lg:col-span-5 space-y-4">
                        <ContactInfoCard
                            icon={MapPin}
                            title="Main Office"
                            content="4-1-15/2&3, M.A. Estate, Hyderabad, Telangana – 500001"
                            subContent="Hyderabad Hub"
                            delay={0.1}
                        />
                        <ContactInfoCard
                            icon={Mail}
                            title="Email Us"
                            content="fusionsports99@gmail.com"
                            subContent="We respond within 24-48 hours"
                            delay={0.2}
                        />
                        <ContactInfoCard
                            icon={Phone}
                            title="Call Us"
                            content="+91 9849032961 / 040-24766060"
                            subContent="Mobile: +91 9959550505"
                            delay={0.3}
                        />

                        <div className="mt-12 p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group hover:border-primary-blue/30 transition-all duration-500">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-blue/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700" />
                            <h5 className="font-black text-slate-900 mb-4 flex items-center gap-3 uppercase text-[10px] tracking-widest relative z-10">
                                <MessageSquare className="w-5 h-5 text-accent-red" /> Partner With Us
                            </h5>
                            <p className="text-slate-500 text-sm mb-8 font-medium relative z-10 leading-relaxed">
                                Are you a supplier or logistics partner looking to work with our manufacturing network?
                            </p>
                            <button className="flex items-center gap-3 text-primary-blue font-black text-[10px] uppercase tracking-widest hover:gap-5 transition-all bg-primary-blue/5 px-6 py-4 rounded-2xl relative z-10">
                                Partner Registration <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Right Side: Enquiry Form */}
                    <div className="lg:col-span-7">
                        <div className="bg-white p-8 md:p-14 rounded-[3rem] shadow-2xl shadow-primary-blue/10 border border-slate-100 relative">
                            <div className="absolute top-0 left-14 w-24 h-2.5 bg-primary-blue rounded-b-3xl" />

                            <div className="mb-10">
                                <h3 className="text-3xl font-black text-slate-900 mb-3 tracking-tighter uppercase">Send an Enquiry</h3>
                                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Fields marked with * are required</p>
                            </div>

                            <AnimatePresence mode="wait">
                                {status === 'success' ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="py-20 text-center"
                                    >
                                        <div className="w-24 h-24 bg-green-50 text-green-500 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-inner animate-bounce">
                                            <CheckCircle className="w-12 h-12" />
                                        </div>
                                        <h4 className="text-3xl font-black text-slate-900 mb-4 tracking-tight uppercase">Enquiry Sent</h4>
                                        <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest leading-relaxed">Our team will review your requirements<br />and get back to you with a quote shortly.</p>
                                        <button
                                            onClick={() => setStatus('idle')}
                                            className="mt-12 px-10 py-4 bg-slate-900 text-white font-black uppercase text-[10px] tracking-[0.3em] rounded-2xl hover:bg-primary-blue transition-all"
                                        >
                                            Back to Form
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="space-y-8"
                                        onSubmit={handleSubmit}
                                    >
                                        <div className="grid md:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Your Name *</label>
                                                <input
                                                    type="text" required
                                                    className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:bg-white focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all font-bold text-slate-900 placeholder:text-slate-300 shadow-sm"
                                                    placeholder="John Doe"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address *</label>
                                                <input
                                                    type="email" required
                                                    className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:bg-white focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all font-bold text-slate-900 placeholder:text-slate-300 shadow-sm"
                                                    placeholder="name@company.com"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Organization Name *</label>
                                                <input
                                                    type="text" required
                                                    className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:bg-white focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all font-bold text-slate-900 placeholder:text-slate-300 shadow-sm"
                                                    placeholder="Company or School Name"
                                                    value={formData.institution}
                                                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Order Quantity *</label>
                                                <select
                                                    className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:bg-white focus:border-primary-blue outline-none transition-all font-black text-slate-900 uppercase text-[10px] tracking-widest shadow-sm cursor-pointer appearance-none"
                                                    value={formData.quantity_range}
                                                    onChange={(e) => setFormData({ ...formData, quantity_range: e.target.value })}
                                                >
                                                    <option>50 - 200 Units</option>
                                                    <option>200 - 1000 Units</option>
                                                    <option>1000+ Units (Bulk Orders)</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Requirement Type</label>
                                            <div className="flex flex-wrap gap-2.5">
                                                {['Custom Sportswear', 'School Uniforms', 'Corporate Uniforms', 'Manufacturing Services'].map(tag => (
                                                    <button
                                                        key={tag} type="button"
                                                        onClick={() => setFormData({ ...formData, requirement_type: tag })}
                                                        className={cn(
                                                            "px-6 py-3 rounded-full border text-[9px] font-black uppercase tracking-[0.2em] transition-all",
                                                            formData.requirement_type === tag
                                                                ? "bg-primary-blue text-white border-primary-blue shadow-lg shadow-primary-blue/20"
                                                                : "bg-white border-slate-100 text-slate-400 hover:border-primary-blue hover:text-primary-blue"
                                                        )}
                                                    >
                                                        {tag}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Your Requirements</label>
                                            <textarea
                                                rows="5"
                                                className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-[2rem] focus:bg-white focus:border-primary-blue focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all font-bold text-slate-900 placeholder:text-slate-300 shadow-sm resize-none"
                                                placeholder="Describe your requirements, fabric preferences, and any specific details..."
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            ></textarea>
                                        </div>

                                        {status === 'error' && (
                                            <motion.div
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className="flex items-center gap-3 p-5 bg-red-50 text-red-600 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-red-100"
                                            >
                                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                                <p>{errorMsg}</p>
                                            </motion.div>
                                        )}

                                        <button
                                            type="submit"
                                            disabled={status === 'submitting'}
                                            className="w-full py-6 bg-primary-blue text-white font-black uppercase tracking-[0.3em] text-[11px] rounded-[1.5rem] shadow-2xl shadow-primary-blue/30 hover:bg-slate-900 hover:-translate-y-1 transition-all flex items-center justify-center gap-4 disabled:opacity-50 disabled:translate-y-0 active:scale-95 group"
                                        >
                                            {status === 'submitting' ? 'Sending...' : 'Send Enquiry'}
                                            <Send className={cn("w-5 h-5 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2", status === 'submitting' && "animate-pulse")} />
                                        </button>

                                        <div className="flex items-center gap-4 pt-4">
                                            <div className="flex-1 h-px bg-slate-200"></div>
                                            <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest px-4">or</span>
                                            <div className="flex-1 h-px bg-slate-200"></div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={handleWhatsAppChat}
                                            className="w-full py-6 bg-green-500 text-white font-black uppercase tracking-[0.3em] text-[11px] rounded-[1.5rem] shadow-2xl shadow-green-500/30 hover:bg-green-600 hover:-translate-y-1 transition-all flex items-center justify-center gap-4 active:scale-95 group"
                                        >
                                            Chat with us on WhatsApp
                                            <MessageSquare className="w-5 h-5 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2" />
                                        </button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Map Section */}
                <div className="mt-24 h-[500px] bg-slate-100 rounded-[3rem] overflow-hidden relative border border-slate-200 group shadow-inner">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10 grayscale group-hover:opacity-20 transition-opacity duration-1000" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center relative z-10 px-6">
                            <div className="w-20 h-20 bg-primary-blue rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl rotate-12">
                                <MapPin className="w-10 h-10 text-white" />
                            </div>
                            <h2 className="text-3xl font-black font-heading uppercase tracking-tighter text-slate-900">Our Location</h2>
                            <p className="text-slate-500 text-xs font-black uppercase tracking-[0.3em] mt-3">Central Hub | Hyderabad Office</p>
                            <div className="mt-10 flex gap-4 justify-center">
                                <span className="flex items-center gap-2 px-6 py-3 bg-white/50 backdrop-blur-md rounded-full text-[10px] font-black text-slate-900 uppercase border border-slate-200">
                                    <Clock className="w-4 h-4 text-primary-blue" /> Average Response: 4 Hours
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
