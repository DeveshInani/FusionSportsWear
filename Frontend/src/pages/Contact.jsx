import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, Globe, CheckCircle, AlertCircle } from 'lucide-react';
import { SectionWrapper } from '../components/SectionWrapper';
import api from '../utils/api';
import { useAuth } from '../hooks/useAuth';
import { cn } from '../utils/cn';

const ContactInfo = ({ icon: Icon, title, content, subContent }) => (
    <div className="flex gap-6 p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-md transition-shadow group">
        <div className="w-12 h-12 bg-slate-50 text-primary-blue rounded-xl border border-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-blue group-hover:text-white transition-colors duration-300 shadow-sm">
            <Icon className="w-6 h-6 text-primary-blue group-hover:text-white" />
        </div>
        <div>
            <h4 className="font-black text-primary-blue mb-1 font-heading tracking-tight uppercase text-xs">{title}</h4>
            <p className="text-gray-600 text-sm mb-1">{content}</p>
            {subContent && <p className="text-gray-400 text-xs">{subContent}</p>}
        </div>
    </div>
);

export const Contact = () => {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        institution: '',
        quantity_range: '50 - 200 Units',
        requirement_type: 'Custom Sportswear',
        message: ''
    });

    const [status, setStatus] = useState('idle'); // idle, submitting, success, error
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        setErrorMsg('');

        try {
            // Mapping the contact form fields to the Enquiry schema
            // Combining institution and requirement_type into the message or handling separately
            const payload = {
                name: formData.name,
                email: formData.email,
                message: `[Institution: ${formData.institution}] [Type: ${formData.requirement_type}] [Qty Range: ${formData.quantity_range}] ${formData.message}`,
                product_id: null,
                user_id: user?.id || null,
                quantity: 1 // Default for now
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
            console.error('Contact form submission failed:', error);
            setStatus('error');
            setErrorMsg(error.response?.data?.detail || 'Failed to send request. Please try again.');
        }
    };

    return (
        <div className="pt-32 pb-24 px-6 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-20 items-start">
                    {/* Left Side: Info */}
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black font-heading text-primary-blue mb-6 tracking-tighter leading-[0.95]">Let's Discuss Your <br />Bulk Requirements</h1>
                        <p className="text-slate-500 text-lg mb-12 font-medium">
                            From design consultation to doorstep delivery, our institutional garmenting experts are here to assist you at every step.
                        </p>

                        <div className="space-y-6">
                            <ContactInfo
                                icon={MapPin}
                                title="Manufacturing HQ"
                                content="Plot No. 45-B, Industrial Estate, Bannerghatta Road, Bangalore - 560076"
                                subContent="Unit 1: Garmenting | Unit 2: Printing & Embroidery"
                            />
                            <ContactInfo
                                icon={Mail}
                                title="Business Enquiries"
                                content="sales@fusionsportswear.com"
                                subContent="Expect a response within 4 working hours."
                            />
                            <ContactInfo
                                icon={Phone}
                                title="Phone & WhatsApp"
                                content="+91 80 4455 6677 / +91 98765 43210"
                                subContent="Mon - Sat: 9:00 AM to 7:00 PM"
                            />
                            <ContactInfo
                                icon={Globe}
                                title="Global Distribution"
                                content="Exports to 12+ countries worldwide."
                            />
                        </div>

                        <div className="mt-12 p-10 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner">
                            <h5 className="font-black text-primary-blue mb-3 flex items-center gap-3 uppercase text-xs tracking-widest">
                                <MessageSquare className="w-5 h-5 text-accent-red" /> Registered Vendor?
                            </h5>
                            <p className="text-slate-500 text-sm mb-6 font-medium">Are you looking to supply raw materials or join our logistics network?</p>
                            <button className="text-primary-blue font-black text-sm hover:underline uppercase tracking-widest">Apply for Vendor Registration →</button>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-gray-50 relative">
                        <div className="absolute top-0 right-10 w-20 h-2 bg-primary-blue rounded-b-full" />
                        <h3 className="text-3xl font-black font-heading text-primary-blue mb-2 tracking-tight">Request a Formal Quote</h3>
                        <p className="text-slate-400 text-sm mb-8 font-medium">Fields marked with * are mandatory for B2B processing.</p>

                        <AnimatePresence mode="wait">
                            {status === 'success' ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="py-12 text-center"
                                >
                                    <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle className="w-10 h-10" />
                                    </div>
                                    <h4 className="text-2xl font-black text-primary-blue mb-2 tracking-tight">Request Received!</h4>
                                    <p className="text-slate-500 font-medium">Our enterprise team will contact you shortly with a formal proposal.</p>
                                        <button
                                            onClick={() => setStatus('idle')}
                                            className="mt-8 text-primary-blue font-black hover:underline uppercase text-xs tracking-widest"
                                        >
                                            Send another request
                                        </button>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="space-y-6"
                                    onSubmit={handleSubmit}
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Contact Name *</label>
                                            <input
                                                type="text"
                                                required
                                                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all font-medium placeholder:text-slate-300 shadow-sm"
                                                placeholder="John Doe"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Work Email *</label>
                                            <input
                                                type="email"
                                                required
                                                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all font-medium placeholder:text-slate-300 shadow-sm"
                                                placeholder="name@company.com"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Institution/Company *</label>
                                            <input
                                                type="text"
                                                required
                                                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all font-medium placeholder:text-slate-300 shadow-sm"
                                                placeholder="Organization Name"
                                                value={formData.institution}
                                                onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Estimated Quantity *</label>
                                            <select
                                                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all font-black text-primary-blue uppercase text-[10px] tracking-widest shadow-sm"
                                                value={formData.quantity_range}
                                                onChange={(e) => setFormData({ ...formData, quantity_range: e.target.value })}
                                            >
                                                <option>50 - 200 Units</option>
                                                <option>200 - 1000 Units</option>
                                                <option>1000+ Units (Enterprise)</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Primary Requirement</label>
                                        <div className="flex flex-wrap gap-2 pt-2">
                                            {['Custom Sportswear', 'School Uniforms', 'Corporate Merch', 'Medical Scrubs'].map(tag => (
                                                <button
                                                    key={tag}
                                                    type="button"
                                                    onClick={() => setFormData({ ...formData, requirement_type: tag })}
                                                    className={cn(
                                                        "px-5 py-2 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all",
                                                        formData.requirement_type === tag
                                                            ? "bg-primary-blue text-white border-primary-blue shadow-lg shadow-primary-blue/20"
                                                            : "border-slate-100 text-slate-400 hover:border-primary-blue hover:text-primary-blue"
                                                    )}
                                                >
                                                    {tag}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Message / Specifications</label>
                                        <textarea
                                            rows="4"
                                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-primary-blue/5 outline-none transition-all font-medium placeholder:text-slate-300 shadow-sm"
                                            placeholder="Please describe fabric preferences, sizes, and timeline..."
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        ></textarea>
                                    </div>

                                    {status === 'error' && (
                                        <div className="flex items-center gap-2 p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100">
                                            <AlertCircle className="w-4 h-4" />
                                            <p>{errorMsg}</p>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={status === 'submitting'}
                                        className="w-full py-5 bg-primary-blue text-white font-black uppercase tracking-[0.2em] text-xs rounded-2xl shadow-xl shadow-primary-blue/20 hover:bg-accent-red hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:translate-y-0"
                                    >
                                        {status === 'submitting' ? 'Processing...' : 'Submit Request'} <Send className="w-5 h-5 ml-2" />
                                    </button>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Map Placeholder */}
                <div className="mt-24 h-[400px] bg-gray-100 rounded-[3rem] overflow-hidden relative border border-gray-200">
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-50/50">
                        <div className="text-center">
                            <MapPin className="w-14 h-14 text-primary-blue mx-auto mb-6 opacity-20" />
                            <p className="text-primary-blue font-black font-heading uppercase tracking-widest text-xs">Interactive Location View</p>
                            <p className="text-slate-400 text-xs font-medium mt-2">Industrial Estate Phase II, Bangalore</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
